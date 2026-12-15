import type { Metadata } from 'next';
import OptionsClient from './OptionsClient';

export const metadata: Metadata = {
  title: 'NSE F&O Option Chain',
  description: 'Explore active NSE stock option chains across available expiries and open premium charts for every call and put contract.',
  alternates: { canonical: '/options' }
};

export default function OptionsPage() {
  return <OptionsClient />;
}
