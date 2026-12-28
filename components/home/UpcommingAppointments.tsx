import { ArrowRight, Clock3, MoreVertical } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { patientsData } from "../../lib/demoData";
import type { AppointmentStatus } from "@/app/types/types";
import EmptyDataMsg from "../ui/EmptyDataMsg";

const statusStyles: Record<AppointmentStatus, string> = {
  Confirmed: "is-confirmed",
  Pending: "is-pending",
  "Checked In": "is-checked-in",
  Cancelled: "is-cancelled",
};

const avatarTones = [
  "avatar-primary",
  "avatar-secondary",
  "avatar-warning",
  "avatar-danger",
  "avatar-accent",
];

export default function UpcommingAppointments() {
  const appointments = [...patientsData]
    .filter((patient) => patient.status !== "Cancelled")
    .sort((a, b) =>
      `${a.appointmentDate} ${a.appointment}`.localeCompare(
        `${b.appointmentDate} ${b.appointment}`,
      ),
    )
    .slice(0, 5);

  if (!patientsData)
    return (
      <EmptyDataMsg
        title="No new upcoming appointments!"
        msg="Please book a new appointment."
      />
    );

  return (
    <section
      aria-label="Upcoming appointments"
      className="upcomingAppointments">
      <header className="upcomingAppointments__header">
        <h2 className="upcomingAppointments__heading">
          <Clock3 className="upcomingAppointments__heading-icon" />
          Upcoming Appointments
        </h2>

        <Link href="/appointments" className="upcomingAppointments__view-all">
          View all
          <ArrowRight />
        </Link>
      </header>

      <ul className="upcomingAppointments__list">
        {appointments.map((patient, index) => (
          <li key={patient.id} className="upcomingAppointments__item">
            <div
              className={`upcomingAppointments__avatar ${
                avatarTones[index % avatarTones.length]
              }`}>
              {index === 0 ? (
                <Image
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/ava.jpg`}
                  alt=""
                  fill
                  sizes="40px"
                  className="upcomingAppointments__avatar-image"
                />
              ) : (
                <span className="upcomingAppointments__initials">
                  {patient.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")}
                </span>
              )}
            </div>

            <div className="upcomingAppointments__info">
              <p className="upcomingAppointments__name">{patient.name}</p>
              <p className="upcomingAppointments__service">{patient.service}</p>
            </div>

            <span className="upcomingAppointments__time">
              <Clock3 />
              {patient.appointment}
            </span>

            <span
              className={`upcomingAppointments__status ${
                statusStyles[patient.status] ?? "is-default"
              }`}>
              {patient.status}
            </span>

            <button
              type="button"
              aria-label={`More options for ${patient.name}`}
              aria-haspopup="menu"
              className="upcomingAppointments__more">
              <MoreVertical />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
