export default function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#0b1424" stroke="#1d4ed8" strokeWidth="2" />
      <rect x="18" y="35" width="7" height="12" rx="2" fill="#38bdf8" />
      <rect x="29" y="27" width="7" height="20" rx="2" fill="#60a5fa" />
      <rect x="40" y="18" width="7" height="29" rx="2" fill="#3b82f6" />
    </svg>
  );
}
