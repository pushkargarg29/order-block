import type { Metadata } from 'next';
import MethodologyPinGate from './MethodologyPinGate';

export const metadata: Metadata = {
  title: 'Methodology',
  description: 'The quantitative rules, scoring model and risk controls used by Stoclio.',
  alternates: { canonical: '/methodology' },
  robots: { index: false, follow: true }
};

export const dynamic = 'force-dynamic';

export default function Page() {
  return <MethodologyPinGate />;
}
