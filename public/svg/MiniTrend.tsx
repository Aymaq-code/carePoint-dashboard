import { toneStyles } from "@/lib/contents";

export default function MiniTrend({ tone }: { tone: string }) {
  const chartColor = toneStyles[tone] ?? "is-blue";

  return (
    <svg
      viewBox="0 0 140 60"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`footerStats__trend ${chartColor}`}>
      <defs>
        <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.45" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <path
        d="M0 52 C12 50 18 38 30 40 C42 42 48 46 58 30 C68 14 78 28 88 20 C98 12 108 18 118 8 C126 0 134 4 140 0"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <path
        d="M0 60 C12 58 18 46 30 48 C42 50 48 54 58 38 C68 22 78 36 88 28 C98 20 108 26 118 16 C126 8 134 12 140 8 V60 H0Z"
        fill="url(#trendFill)"
      />
    </svg>
  );
}
