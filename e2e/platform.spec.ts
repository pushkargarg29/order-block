import { expect, test, type Page } from '@playwright/test';

const expiry = '2026-12-31';
const universe = {
  count: 2,
  symbols: [
    { symbol: 'RELIANCE', name: 'Reliance Industries' },
    { symbol: 'TCS', name: 'Tata Consultancy Services' }
  ]
};
const emptyScan = {
  tf: '15m',
  at: Date.now(),
  total: 2,
  scanned: 2,
  failed: 0,
  rows: [],
  regime: null,
  model: { fitted: false, trainedAt: null, samples: 0 }
};
const candles = Array.from({ length: 60 }, (_, index) => {
  const close = 25000 + index * 2;
  return {
    t: Date.parse('2026-12-14T09:15:00+05:30') + index * 900_000,
    o: close - 1,
    h: close + 2,
    l: close - 2,
    c: close,
    v: 1000 + index
  };
});

async function stubJson(page: Page, pattern: string, body: unknown) {
  await page.route(pattern, route => route.fulfill({ json: body }));
}

async function acceptTerms(page: Page) {
  await page.goto('/');
  const dialog = page.getByRole('dialog', { name: 'Terms & risk notice' });
  if (await dialog.isVisible()) {
    const accept = dialog.getByRole('button', { name: 'Accept and enter' });
    await expect(accept).toBeDisabled();
    await dialog.getByRole('checkbox').check();
    await accept.click();
    await expect(dialog).toBeHidden();
  }
}

test('navbar stays usable at desktop widths without overlapping search', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.addInitScript(() => sessionStorage.setItem('stoclio:terms-accepted', 'true'));
  await page.goto('/');

  const navigation = page.getByRole('navigation', { name: 'Primary navigation' });
  const menu = page.getByRole('button', { name: 'Menu' });
  const search = page.locator('header.nav').getByRole('search');
  await expect(menu).toBeVisible();
  await expect(navigation).toBeHidden();

  const [menuBox, searchBox] = await Promise.all([menu.boundingBox(), search.boundingBox()]);
  expect(menuBox).not.toBeNull();
  expect(searchBox).not.toBeNull();
  expect(menuBox!.x).toBeGreaterThanOrEqual(searchBox!.x + searchBox!.width);

  await menu.click();
  await expect(navigation.getByRole('link', { name: 'Liquidity Board' })).toBeVisible();
  await navigation.getByRole('link', { name: 'Watchlist' }).click();
  await expect(page).toHaveURL(/\/watchlist$/);
  await expect(navigation).toBeHidden();

  await page.setViewportSize({ width: 2560, height: 900 });
  await page.goto('/');
  await expect(navigation).toBeVisible();
  await expect(menu).toBeHidden();
  const [logoBox, navigationBox, wideSearchBox] = await Promise.all([
    page.locator('header.nav').getByRole('link', { name: 'Stoclio home' }).boundingBox(),
    navigation.boundingBox(),
    search.boundingBox()
  ]);
  expect(logoBox).not.toBeNull();
  expect(navigationBox).not.toBeNull();
  expect(wideSearchBox).not.toBeNull();
  expect(navigationBox!.x).toBeGreaterThanOrEqual(logoBox!.x + logoBox!.width);
  expect(wideSearchBox!.x).toBeGreaterThanOrEqual(navigationBox!.x + navigationBox!.width);
});

test('timeframe selections stay isolated to their page', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('stoclio:terms-accepted', 'true'));
  await page.route('**/api/scan?**', route => {
    const tf = new URL(route.request().url()).searchParams.get('tf') ?? '15m';
    return route.fulfill({ json: { ...emptyScan, tf, at: Date.now() } });
  });
  await stubJson(page, '**/api/quotes?**', { at: Date.now(), coverage: 0, quotes: {} });

  await page.goto('/board');
  await page.getByRole('tab', { name: '5m', exact: true }).click();
  await expect(page.getByRole('tab', { name: '5m', exact: true })).toHaveAttribute('aria-selected', 'true');

  await page.goto('/plans');
  await expect(page.getByRole('tab', { name: '15m', exact: true })).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('tab', { name: '1H' }).click();
  await expect(page.getByRole('tab', { name: '1H' })).toHaveAttribute('aria-selected', 'true');

  await page.goto('/board');
  await expect(page.getByRole('tab', { name: '5m', exact: true })).toHaveAttribute('aria-selected', 'true');
  await page.goto('/plans');
  await expect(page.getByRole('tab', { name: '1H' })).toHaveAttribute('aria-selected', 'true');
});

test('market globe canvas draws a populated scan', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => sessionStorage.setItem('stoclio:terms-accepted', 'true'));
  await page.route('**/api/scan?**', async route => {
    await new Promise(resolve => setTimeout(resolve, 500));
    await route.fulfill({ json: {
      ...emptyScan,
      at: Date.now(),
      total: 1,
      scanned: 1,
      scanCoverage: 1,
      rows: [{
        symbol: 'RELIANCE', name: 'Reliance Industries', ltp: 2500, changePct: 0.8,
        bias: 'bullish', score: 78, pModel: null, rank: 82, signed: 78, choppy: false,
        er: 0.5, rsi: 57, rvol: 1.2, atrPct: 1.5, zone: null,
        support: null, resistance: null, liquidity: null, plan: null, lastEvent: null, sweep: null,
        ctx: {
          oi: null, htf: null, regime: null, walls: null,
          flags: { ban: false, earnings: null }, adjustments: []
        }
      }]
    } });
  });
  await stubJson(page, '**/api/quotes?**', { at: Date.now(), coverage: 0, quotes: {} });

  await page.goto('/');
  const canvas = page.getByRole('img', { name: /Interactive market globe showing 1/ });
  await canvas.scrollIntoViewIfNeeded();
  await expect(canvas).toBeVisible();
  await expect.poll(() => canvas.evaluate(node => {
    const canvas = node as HTMLCanvasElement;
    const context = canvas.getContext('2d');
    if (!context) return 0;
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
    let count = 0;
    for (let i = 3; i < data.length; i += 16) if (data[i] > 0) count++;
    return count;
  })).toBeGreaterThan(100);
  expect(errors).toEqual([]);
});

test('terms, primary navigation, and options contract chart work end to end', async ({ page }) => {
  const errors: string[] = [];
  const chartTimeframes: string[] = [];
  page.on('pageerror', error => errors.push(error.message));

  await stubJson(page, '**/api/universe', universe);
  await stubJson(page, '**/api/scan?**', emptyScan);
  await stubJson(page, '**/api/quotes?**', { at: Date.now(), coverage: 0, quotes: {} });

  await page.route('**/api/options/chart?**', async route => {
    const params = new URL(route.request().url()).searchParams;
    chartTimeframes.push(params.get('tf') ?? '');
    await route.fulfill({
      json: {
        symbol: 'RELIANCE',
        expiry,
        strike: 25000,
        right: 'CE',
        timeframe: params.get('tf') ?? '5m',
        candles,
        at: Date.now()
      }
    });
  });
  await page.route('**/api/options?**', route => route.fulfill({
    json: {
      symbol: 'RELIANCE',
      name: 'Reliance Industries',
      expiry,
      expiries: [expiry],
      lotSize: 250,
      spot: 25000,
      rows: [
        {
          strike: 25000,
          call: { ltp: null, close: 150, volume: 1000, oi: 5000, previousOi: 4500, bid: null, bidQuantity: null, ask: null, askQuantity: null, iv: 18, delta: 0.5, gamma: null, theta: null, vega: null, probabilityOfProfit: null },
          put: { ltp: null, close: 145, volume: 900, oi: 6000, previousOi: 5500, bid: null, bidQuantity: null, ask: null, askQuantity: null, iv: 19, delta: -0.5, gamma: null, theta: null, vega: null, probabilityOfProfit: null }
        },
        {
          strike: 25100,
          call: { ltp: null, close: 100, volume: 500, oi: 3000, previousOi: 2800, bid: null, bidQuantity: null, ask: null, askQuantity: null, iv: 17, delta: 0.4, gamma: null, theta: null, vega: null, probabilityOfProfit: null },
          put: null
        }
      ],
      metrics: { callOi: 8000, putOi: 6000, pcr: 0.75, maxPain: 25000, atmStrike: 25000 },
      marketOpen: false,
      at: Date.now()
    }
  }));

  await acceptTerms(page);
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Option Chain' }).click();
  await expect(page.getByRole('heading', { name: 'Options Chain' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'RELIANCE option chain' })).toBeVisible();

  await page.getByLabel('Filter strike').fill('25000');
  await expect(page.getByRole('button', { name: `Show chart for RELIANCE ${expiry} 25000 CE` })).toBeVisible();
  await page.getByRole('button', { name: `Show chart for RELIANCE ${expiry} 25000 CE` }).click();
  await expect(page.getByRole('heading', { name: `RELIANCE ${expiry} 25000 CE` })).toBeVisible();

  await page.getByRole('tab', { name: '15m' }).click();
  await expect.poll(() => chartTimeframes).toContain('15m');
  expect(errors).toEqual([]);
});

test('watchlist search adds and removes an active symbol', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => sessionStorage.setItem('stoclio:terms-accepted', 'true'));
  await stubJson(page, '**/api/universe', universe);
  await stubJson(page, '**/api/scan?**', emptyScan);
  await stubJson(page, '**/api/quotes?**', { at: Date.now(), coverage: 0, quotes: {} });

  await page.goto('/watchlist');
  await expect(page.getByRole('heading', { name: 'Watchlist' })).toBeVisible();
  await page.getByLabel('Add an active NSE F&O stock').fill('RELIANCE');
  await page.getByRole('option').getByRole('button').click();

  await expect(page.getByRole('status')).toContainText('RELIANCE added to your watchlist.');
  const card = page.getByRole('article').filter({ hasText: 'RELIANCE' });
  await expect(card).toBeVisible();
  await card.getByRole('button', { name: 'Remove RELIANCE from watchlist' }).click();
  await expect(page.getByText('Build your personal market desk')).toBeVisible();
  expect(errors).toEqual([]);
});

test('stock chart controls load a simulated backtest', async ({ page }) => {
  const errors: string[] = [];
  const requestedExpiries: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => sessionStorage.setItem('stoclio:terms-accepted', 'true'));
  await stubJson(page, '**/api/universe', universe);
  await stubJson(page, '**/api/scan?**', emptyScan);
  await stubJson(page, '**/api/quotes?**', { at: Date.now(), coverage: 0, quotes: {} });
  await page.route('**/api/options?**', route => {
    const params = new URL(route.request().url()).searchParams;
    const selectedExpiry = params.get('expiry') || expiry;
    requestedExpiries.push(selectedExpiry);
    return route.fulfill({ json: {
      symbol: params.get('symbol') || 'RELIANCE',
      name: 'Reliance Industries',
      expiry: selectedExpiry,
      expiries: [expiry, '2027-01-07'],
      lotSize: 250,
      spot: 25000,
      rows: [],
      metrics: { callOi: 0, putOi: 0, pcr: null, maxPain: null, atmStrike: null },
      marketOpen: false,
      at: Date.now()
    } });
  });
  await stubJson(page, '**/api/candles**', {
    symbol: 'RELIANCE',
    name: 'Reliance Industries',
    lot: 250,
    tf: '15m',
    candles,
    analysis: {
      last: 25000, atr: 100, rsi: 50, ema20: 25000, ema50: 24900, vwap: null, er: 0.5, rvol: 1,
      trend: 0, biasScore: 0, bias: 'neutral', choppy: true, pModel: null, score: 0, rank: 0, proximity: 0,
      zones: [], activeZone: null, fvgs: [], liquidity: [], sweeps: [], events: [],
      support: null, resistance: null, liquidityLevel: null, plan: null, ema20Series: [], ema50Series: [],
      features: null, planLevels: []
    },
    ctx: {
      oi: null,
      htf: null,
      regime: null,
      walls: {
        expiry: '2026-12-29', spot: 25000, callWall: 7500, callWallOi: 209875,
        putWall: 7000, putWallOi: 106375, pcr: 0.58, maxPain: 7300, atmIv: 27.5,
        topCalls: [{ strike: 7500, oi: 209875, chgOi: 13875 }],
        topPuts: [{ strike: 7000, oi: 106375, chgOi: 1500 }]
      },
      flags: { ban: false, earnings: null },
      adjustments: []
    },
    regime: null,
    model: { fitted: false, trainedAt: null },
    quote: null,
    at: Date.now()
  });
  await stubJson(page, '**/api/backtest?**', {
    symbol: 'RELIANCE',
    tf: '15m',
    strategy: 'ema-crossover',
    bars: 100,
    from: candles[0].t,
    to: candles[candles.length - 1].t,
    quant: {
      strategy: 'ema-crossover',
      trades: 0,
      winRate: 0,
      expectancyR: 0,
      profitFactor: null,
      maxDrawdownR: 0,
      recent: []
    },
    model: { fitted: false, trainedAt: null, samples: 0, oos: null },
    costPctPerSide: 0.06
  });

  await page.goto('/chart');
  await page.getByRole('combobox', { name: 'Search active NSE F&O stocks by symbol or company name' }).fill('RELIANCE');
  await page.getByRole('option').getByRole('button').click();
  await expect(page).toHaveURL(/\/chart\/RELIANCE/);
  await expect(page.getByRole('heading', { name: 'RELIANCE', exact: true })).toBeVisible();
  await page.getByRole('heading', { name: 'Options-chain open-interest walls' }).scrollIntoViewIfNeeded();
  await expect(page.locator('.options-wall-table')).toBeHidden();
  await expect(page.locator('.options-wall-mobile')).toBeVisible();
  await expect(page.locator('.options-wall-mobile-side').first()).toContainText('7500');
  await expect(page.getByRole('link', { name: 'All expiries & strikes' })).toHaveAttribute('href', '/options?symbol=RELIANCE');
  await page.getByRole('tab', { name: '3D' }).click();
  await expect(page.getByRole('tab', { name: '3D' })).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('tab', { name: '2D' }).click();
  await page.getByLabel('Chart strategy').selectOption('ema-crossover');
  await page.getByRole('button', { name: 'Run backtest' }).click();
  await expect(page.getByText('100 bars')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Recent simulated trades' })).toBeVisible();
  await page.getByRole('link', { name: 'All expiries & strikes' }).click();
  await expect(page).toHaveURL(/\/options\?symbol=RELIANCE$/);
  await expect(page.getByLabel(/F&O stock/)).toHaveValue('RELIANCE');
  await expect(page.locator('#options-symbol-list option')).toHaveCount(2);
  await page.getByLabel('Expiry').selectOption('2027-01-07');
  await expect.poll(() => requestedExpiries).toContain('2027-01-07');
  expect(errors).toEqual([]);
});
