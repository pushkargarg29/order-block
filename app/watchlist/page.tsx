import type { Metadata } from 'next';
import WatchlistClient from './WatchlistClient';

export const metadata: Metadata = {
  title: 'Watchlist',
  description: 'Track selected NSE F&O stocks with live prices, market bias, order-block distance and trade levels.',
  alternates: { canonical: '/watchlist' }
};

export default function WatchlistPage() {
  return <WatchlistClient />;
}
