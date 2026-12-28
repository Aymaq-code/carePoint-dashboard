export default function MiniRing() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="footerStats__ring">
      <defs>
        <linearGradient id="ringGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="55%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>

      <circle
        cx="32"
        cy="32"
        r="24"
        fill="none"
        stroke="rgba(191, 219, 254, 0.55)"
        strokeWidth="8"
      />

      <circle
        cx="32"
        cy="32"
        r="24"
        fill="none"
        stroke="url(#ringGradient)"
        strokeWidth="8"
        strokeDasharray="135 151"
        strokeLinecap="round"
      />
    </svg>
  );
}
