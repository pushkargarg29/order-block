import type { Metadata } from 'next';
import XrayClient from './XrayClient';
import { initialScan } from '@/lib/snapshot';
export const metadata: Metadata = {
  title: 'Market X-Ray',
  description: 'Explore the active NSE F&O universe with open-interest, trend and market-structure context.',
  alternates: { canonical: '/xray' }
};
export default async function Page() {
  const initial = await initialScan('15m');
  return <XrayClient initial={initial} />;
}
