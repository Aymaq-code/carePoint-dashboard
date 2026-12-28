import { toneStyles } from "@/lib/contents";

export default function MiniBars({ tone }: { tone: string }) {
  const chartColor = toneStyles[tone] ?? "is-violet";
  const bars = [10, 18, 14, 28, 36, 30, 44, 52, 48, 58];

  return (
    <div aria-hidden="true" className={`footerStats__bars ${chartColor}`}>
      {bars.map((height, index) => (
        <span key={index} className="footerStats__bar" style={{ height }} />
      ))}
    </div>
  );
}
