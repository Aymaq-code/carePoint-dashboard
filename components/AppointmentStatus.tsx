import { appointmentStats } from "@/lib/demoData";
import { TrendingUp, TrendingDown, Star } from "lucide-react";
import Animation from "./ui/Animation";
import EmptyDataMsg from "./ui/EmptyDataMsg";

const trendClass = (trend: string) =>
  trend === "up" ? "up" : trend === "down" ? "down" : "neutral";

export default function AppointmentStatus() {
  return (
    <section aria-label="Clinic statistics" className="dashboardStatus">
      {appointmentStats.length === 0 ? (
        <EmptyDataMsg title="No dashboard updates yet!" width="100%" />
      ) : (
        appointmentStats.map((stat, index) => {
          const Icon = stat.icon;
          const isRating = stat.title === "Patient Rating";
          const ratingValue = parseFloat(String(stat.value)) || 0;

          return (
            <Animation
              key={stat.id}
              className="animate-slide-up"
              delay={index * 80}>
              <article
                className={`dashboardStatus__card dashboardStatus__card--${stat.color}`}>
                <span className="dashboardStatus__icon">
                  <Icon size={27} aria-hidden="true" />
                </span>

                <div className="dashboardStatus__content">
                  <p className="dashboardStatus__value">{stat.value}</p>
                  <h2 className="dashboardStatus__title">{stat.title}</h2>

                  {isRating ? (
                    <div
                      className="dashboardStatus__rating"
                      aria-label={`${ratingValue} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((star) => {
                        const fill = Math.max(
                          0,
                          Math.min(1, ratingValue - (star - 1)),
                        );

                        return (
                          <span
                            key={star}
                            className="dashboardStatus__star"
                            style={{ ["--fill" as string]: fill }}>
                            <Star size={13} className="empty" />
                            <Star
                              size={13}
                              className="filled"
                              style={{
                                clipPath: `inset(0 ${(1 - fill) * 100}% 0 0)`,
                              }}
                            />
                          </span>
                        );
                      })}
                    </div>
                  ) : (
                    <div
                      className={`dashboardStatus__trend ${trendClass(stat.trend)}`}>
                      {stat.trend === "up" && <TrendingUp size={14} />}
                      {stat.trend === "down" && <TrendingDown size={14} />}

                      <span>
                        {stat.trend === "down" ? "-" : "+"}
                        {stat.percentage}%
                      </span>
                    </div>
                  )}
                </div>

                {!isRating && (
                  <svg
                    className="dashboardStatus__sparkline"
                    viewBox="0 0 100 44"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true">
                    <defs>
                      <linearGradient
                        id={`spark-${stat.id}`}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1">
                        <stop
                          offset="0%"
                          stopColor="currentColor"
                          stopOpacity="0.35"
                        />
                        <stop
                          offset="100%"
                          stopColor="currentColor"
                          stopOpacity="0.02"
                        />
                      </linearGradient>
                    </defs>

                    <path
                      d="M0 40 C12 38 16 27 27 30 S42 35 52 22 S66 27 76 17 S88 21 100 2"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    <path
                      d="M0 44 C12 42 16 31 27 34 S42 39 52 26 S66 31 76 21 S88 25 100 6 V44 H0Z"
                      fill={`url(#spark-${stat.id})`}
                    />
                  </svg>
                )}
              </article>
            </Animation>
          );
        })
      )}
    </section>
  );
}
