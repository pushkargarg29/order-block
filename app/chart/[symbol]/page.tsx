import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import ChartClient from './ChartClient';
import { isTimeframe } from '@/lib/types';
import { initialChart } from '@/lib/snapshot';
import { findSymbol } from '@/lib/instruments';

type PageProps = {
  params: Promise<{ symbol: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { symbol } = await params;
  const sym = decodeURIComponent(symbol).toUpperCase();
  if (!/^[A-Z0-9&\-]{1,20}$/.test(sym)) return { title: 'Symbol Not Found', robots: { index: false, follow: false } };
  const instrument = await findSymbol(sym);
  if (!instrument) return { title: 'Symbol Not Found', robots: { index: false, follow: false } };
  return {
    title: `${instrument.symbol} Order Block Chart`,
    description: `Order-block, liquidity, open-interest and trade-plan analysis for ${instrument.name} (${instrument.symbol}).`,
    alternates: { canonical: `/chart/${encodeURIComponent(instrument.symbol)}` }
  };
}
export default async function Page({ params, searchParams }: PageProps) {
  const [{ symbol }, query] = await Promise.all([params, searchParams]);
  const sym = decodeURIComponent(symbol).toUpperCase();
  if (!/^[A-Z0-9&\-]{1,20}$/.test(sym)) redirect('/not-found');
  const instrument = await findSymbol(sym);
  if (!instrument) redirect('/not-found');
  const requestedTf = Array.isArray(query.tf) ? query.tf[0] : query.tf;
  const tf = isTimeframe(requestedTf) ? requestedTf : '15m';
  const initial = await initialChart(sym, tf);
  return <ChartClient key={sym} symbol={sym} initialTf={tf} syncTimeframe={isTimeframe(requestedTf)} initial={initial} />;
}
