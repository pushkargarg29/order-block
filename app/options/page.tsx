import type { Metadata } from 'next';
import OptionsClient from './OptionsClient';

export const metadata: Metadata = {
  title: 'NSE F&O Option Chain',
  description: 'Browse active NSE F&O stocks, all provider-listed option expiries and strikes, and open premium charts for call and put contracts.',
  alternates: { canonical: '/options' }
};

type PageProps = { searchParams: Promise<{ symbol?: string | string[] }> };

export default async function OptionsPage({ searchParams }: PageProps) {
  const { symbol } = await searchParams;
  const requestedSymbol = Array.isArray(symbol) ? symbol[0] : symbol;
  const initialSymbol = requestedSymbol && /^[A-Z0-9&-]{1,20}$/i.test(requestedSymbol)
    ? requestedSymbol.toUpperCase()
    : undefined;
  return <OptionsClient initialSymbol={initialSymbol} />;
}
