import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Prefetcher from '@/components/Prefetcher';
import TermsAcceptanceGate from '@/components/TermsAcceptanceGate';
import ScrollProgress from '@/components/ScrollProgress';
import TimeframeProvider from '@/components/TimeframeProvider';
import MarketFeedProvider from '@/components/MarketFeedProvider';
import StoclioAI from '@/components/StoclioAI';
import MarketTicker from '@/components/MarketTicker';
import { getSiteUrl } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: 'Stoclio — NSE F&O Market Structure and Liquidity Analytics', template: '%s · Stoclio' },
  description: 'Professional NSE market-structure analysis covering order blocks, liquidity, open interest and directional setups across active F&O stocks.',
  robots: { index: true, follow: true },
  referrer: 'strict-origin-when-cross-origin'
};
export const viewport: Viewport = { themeColor: '#050506', width: 'device-width', initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  await headers();
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <TermsAcceptanceGate>
          <TimeframeProvider>
            <MarketFeedProvider>
              <ScrollProgress />
              <Navbar />
              <main>{children}</main>
              <Footer />
              <MarketTicker />
              <Prefetcher />
              <StoclioAI />
            </MarketFeedProvider>
          </TimeframeProvider>
        </TermsAcceptanceGate>
      </body>
    </html>
  );
}
