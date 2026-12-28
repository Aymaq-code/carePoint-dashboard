import { QuickLinks } from "@/lib/contents";
import { ArrowRight, ChevronRight, HeartPulse, Plus } from "lucide-react";

export default function BookAppointment() {
  return (
    <aside className="bookAppointment">
      {/* Main appointment button */}
      <button type="button" className="bookAppointment__main-button">
        <Plus />
        Book Appointment
      </button>

      {/* Quick actions */}
      <nav aria-label="Quick actions" className="bookAppointment__nav">
        {QuickLinks.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            className="bookAppointment__quick-link">
            <span className="bookAppointment__quick-icon">
              <Icon />
            </span>

            <span className="bookAppointment__quick-label">{label}</span>

            <ChevronRight className="bookAppointment__chevron" />
          </button>
        ))}
      </nav>

      {/* Health promotional card */}
      <section className="bookAppointment__promo">
        <div className="bookAppointment__promo-content">
          <h2 className="bookAppointment__promo-title">
            Your Health
            <br />
            Our Care
          </h2>

          <p className="bookAppointment__promo-description">
            Book your next visit with ease.
          </p>

          <button type="button" className="bookAppointment__promo-button">
            Book Now
            <ArrowRight />
          </button>
        </div>

        <div aria-hidden="true" className="bookAppointment__decoration" />

        <HeartPulse
          aria-hidden="true"
          className="bookAppointment__heart-icon"
          strokeWidth={1.5}
        />
      </section>
    </aside>
  );
}
