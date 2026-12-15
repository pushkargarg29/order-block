export default function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0b1424" stroke="#2563eb" strokeWidth="2" />
      <rect x="14" y="30" width="8" height="20" rx="2" fill="#38bdf8" />
      <rect x="28" y="18" width="8" height="26" rx="2" fill="#3b82f6" />
      <rect x="42" y="12" width="8" height="22" rx="2" fill="#2563eb" />
    </svg>
  );
}
