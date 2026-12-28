import { HeartPlus, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function GuidToAboutPage() {
  return (
    <div className="guideAbout">
      <HeartPlus className="guideAbout__icon" size={55} />

      <div className="guideAbout__content">
        <h3 className="guideAbout__title">
          Healthy Life
          <br />
          Our Priority
        </h3>

        <Link href="/about" className="guideAbout__link">
          Learn More
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
