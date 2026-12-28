import MiniTrend from "@/public/svg/MiniTrend";
import { clinicInsights } from "../../lib/demoData";
import Animation from "../ui/Animation";
import MiniBars from "@/public/svg/MiniBars";
import MiniRing from "@/public/svg/MiniRing";
import { toneStyles } from "@/lib/contents";
import EmptyDataMsg from "../ui/EmptyDataMsg";

export default function ClinicInsights() {
  if (!clinicInsights?.length) {
    return (
      <EmptyDataMsg
        title="No clinic insights available"
        msg="Clinic performance insights will appear here once data is available."
        width="100%"
      />
    );
  }

  return (
    <footer aria-label="Clinic summary" className="footerStats">
      {clinicInsights.map(
        ({ id, value, label, detail, icon: Icon, tone }, index) => {
          const styles = toneStyles[tone] ?? "is-blue";

          return (
            <Animation
              key={id}
              className="animate-slide-up footerStats__item"
              delay={index * 100}>
              <article className={`footerStats__card ${styles}`}>
                <span className="footerStats__icon">
                  <Icon />
                </span>

                <div className="footerStats__content">
                  <p className="footerStats__value">{value}</p>
                  <p className="footerStats__label">{label}</p>
                  {detail && <p className="footerStats__detail">{detail}</p>}
                </div>

                {id === 2 ? (
                  <MiniRing />
                ) : id === 3 ? (
                  <MiniBars tone={tone} />
                ) : (
                  <MiniTrend tone={tone} />
                )}
              </article>
            </Animation>
          );
        },
      )}
    </footer>
  );
}
