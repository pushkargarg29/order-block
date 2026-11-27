import type { Metadata } from 'next';
import { methodologyHtml } from './content';

export const metadata: Metadata = {
  title: 'Methodology',
  description: 'The quantitative rules, scoring model and risk controls used by Stoclio.',
  alternates: { canonical: '/methodology' },
  robots: { index: true, follow: true }
};

export default function Page() {
  return <div dangerouslySetInnerHTML={{ __html: methodologyHtml }} />;
}
