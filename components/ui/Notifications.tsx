import { Bell } from "lucide-react";

export default function Notifications() {
  return (
    <button type="button" aria-label="3 new notifications" className="noti">
      <Bell className="noti__bill" aria-hidden="true" />
      <span className="noti__value">3</span>
    </button>
  );
}
