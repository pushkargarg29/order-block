import assert from 'node:assert/strict';
import test from 'node:test';
import { NextRequest } from 'next/server';
import { proxy } from '../proxy';
import { verifyBearerSecret } from '../lib/cron-auth';
import { getSiteUrl } from '../lib/site';

test('proxy emits enforced clickjacking CSP and script policy', () => {
  const response = proxy(new NextRequest('https://stoclio.test/'));
  const csp = response.headers.get('content-security-policy') ?? '';
  assert.match(csp, /script-src 'self' 'unsafe-inline'/);
  assert.match(csp, /frame-ancestors 'none'/);
  assert.match(csp, /object-src 'none'/);
});

test('bearer secret verification rejects missing and mismatched credentials', () => {
  assert.equal(verifyBearerSecret('Bearer correct-secret', 'correct-secret'), true);
  assert.equal(verifyBearerSecret(null, 'correct-secret'), false);
  assert.equal(verifyBearerSecret('Bearer wrong-secret', 'correct-secret'), false);
});

test('site URL validation requires an absolute URL', () => {
  const previous = process.env.NEXT_PUBLIC_SITE_URL;
  process.env.NEXT_PUBLIC_SITE_URL = 'not-a-url';
  assert.throws(() => getSiteUrl(), /absolute URL/);
  if (previous === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
  else process.env.NEXT_PUBLIC_SITE_URL = previous;
});
