import { HeartPulse } from "lucide-react";

export default function Logo() {
  return (
    <div className="logo">
      <HeartPulse
        aria-hidden="true"
        size={44}
        strokeWidth={1.8}
        className="logo__icon"
      />

      <div className="logo__content">
        <h1 className="logo__title">CarePoint</h1>
        <p className="logo__subtitle">Clinic Dashboard</p>
      </div>
    </div>
  );
}
