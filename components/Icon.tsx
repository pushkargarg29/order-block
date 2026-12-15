import type { ReactNode } from 'react';

export type IconName = 'arrow-right' | 'arrow-up-right' | 'trend-up' | 'trend-down' | 'sort-up' | 'sort-down' | 'refresh' | 'send';

const paths: Record<IconName, ReactNode> = {
  'arrow-right': <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  'arrow-up-right': <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
  'trend-up': <><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
  'trend-down': <><path d="m3 7 6 6 4-4 8 8" /><path d="M15 17h6v-6" /></>,
  'sort-up': <path d="m6 15 6-6 6 6" />,
  'sort-down': <path d="m6 9 6 6 6-6" />,
  refresh: <><path d="M20 7v5h-5" /><path d="M19 12a7 7 0 0 0-12-5L4 10" /><path d="M4 17v-5h5" /><path d="M5 12a7 7 0 0 0 12 5l3-3" /></>,
  send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>
};

export default function Icon({ name, size = 16, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={`icon${className ? ` ${className}` : ''}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
