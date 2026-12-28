"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { patientsData } from "../../lib/demoData";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function AppointmentCalender() {
  const [shownMonth, setShownMonth] = useState<Date | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");

  useEffect(() => {
    const now = new Date();
    setShownMonth(new Date(now.getFullYear(), now.getMonth(), 1));
    setSelectedDate(dateKey(now));
  }, []);

  const year = shownMonth?.getFullYear() ?? 0;
  const month = shownMonth?.getMonth() ?? 0;
  const daysInMonth = shownMonth ? new Date(year, month + 1, 0).getDate() : 0;
  const leadingDays = shownMonth ? new Date(year, month, 1).getDay() : 0;
  const previousMonthDays = shownMonth ? new Date(year, month, 0).getDate() : 0;
  const totalCells = shownMonth
    ? Math.ceil((leadingDays + daysInMonth) / 7) * 7
    : 0;

  const monthAppointments = useMemo(
    () =>
      shownMonth
        ? patientsData.filter((patient) => {
            const date = new Date(`${patient.appointmentDate}T00:00:00`);
            return (
              date.getFullYear() === year &&
              date.getMonth() === month &&
              patient.status !== "Cancelled"
            );
          })
        : [],
    [shownMonth, year, month],
  );

  const completedCount = monthAppointments.filter(
    (patient) => patient.status === "Checked In",
  ).length;
  const pendingCount = monthAppointments.filter(
    (patient) => patient.status === "Pending",
  ).length;

  function changeMonth(offset: number) {
    if (!shownMonth) return;
    setShownMonth(new Date(year, month + offset, 1));
  }

  if (!shownMonth) {
    return (
      <section
        aria-label="Appointment calendar"
        className="appointmentCalendar appointmentCalendar--loading">
        <header className="appointmentCalendar__header">
          <div className="appointmentCalendar__heading">
            <CalendarDays className="appointmentCalendar__main-icon" />
            <h2>Appointment Calendar</h2>
          </div>
        </header>

        <div className="appointmentCalendar__loading-grid" aria-hidden="true">
          {Array.from({ length: 35 }).map((_, i) => (
            <div key={i} className="appointmentCalendar__skeleton" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Appointment calendar" className="appointmentCalendar">
      <div className="appointmentCalendar__decoration" aria-hidden="true">
        <svg viewBox="0 0 160 80" fill="none" preserveAspectRatio="none">
          <defs>
            <linearGradient id="calWave" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.35" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path
            d="M0 60 C25 55 40 35 65 42 C90 49 105 28 130 34 C145 38 152 30 160 26 V80 H0Z"
            fill="url(#calWave)"
          />
        </svg>
      </div>

      <header className="appointmentCalendar__header">
        <div className="appointmentCalendar__heading">
          <CalendarDays className="appointmentCalendar__main-icon" />
          <h2>Appointment Calendar</h2>
        </div>

        <div className="appointmentCalendar__controls">
          <button
            type="button"
            onClick={() => changeMonth(-1)}
            aria-label="Previous month"
            className="appointmentCalendar__nav-button">
            <ChevronLeft />
          </button>

          <button
            type="button"
            aria-live="polite"
            className="appointmentCalendar__month-label">
            {monthNames[month]} {year}
            <ChevronDown className="appointmentCalendar__dropdown-icon" />
          </button>

          <button
            type="button"
            onClick={() => changeMonth(1)}
            aria-label="Next month"
            className="appointmentCalendar__nav-button">
            <ChevronRight />
          </button>
        </div>
      </header>

      <div className="appointmentCalendar__grid">
        {weekdays.map((day) => (
          <div key={day} className="appointmentCalendar__weekday">
            {day}
          </div>
        ))}

        {Array.from({ length: totalCells }, (_, index) => {
          const dayNumber = index - leadingDays + 1;
          const inMonth = dayNumber > 0 && dayNumber <= daysInMonth;
          const actualDay = inMonth
            ? dayNumber
            : dayNumber <= 0
              ? previousMonthDays + dayNumber
              : dayNumber - daysInMonth;

          const cellDate = new Date(
            year,
            month + (dayNumber <= 0 ? -1 : dayNumber > daysInMonth ? 1 : 0),
            actualDay,
          );

          const key = dateKey(cellDate);
          const appointments = patientsData.filter(
            (patient) =>
              patient.appointmentDate === key && patient.status !== "Cancelled",
          );

          const hasCompleted = appointments.some(
            (patient) => patient.status === "Checked In",
          );
          const hasPending = appointments.some(
            (patient) => patient.status === "Pending",
          );
          const selected = key === selectedDate;

          const dayClasses = [
            "appointmentCalendar__day",
            selected && "is-selected",
            !inMonth && "is-outside",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                setSelectedDate(key);
                if (!inMonth) {
                  setShownMonth(
                    new Date(cellDate.getFullYear(), cellDate.getMonth(), 1),
                  );
                }
              }}
              aria-pressed={selected}
              aria-label={`${monthNames[cellDate.getMonth()]} ${actualDay}, ${cellDate.getFullYear()}${
                appointments.length
                  ? `, ${appointments.length} appointment${appointments.length === 1 ? "" : "s"}`
                  : ""
              }`}
              className={dayClasses}>
              <span className="appointmentCalendar__day-number">
                {actualDay}
              </span>

              {appointments.length > 0 && (
                <span
                  className={`appointmentCalendar__dot ${
                    hasPending
                      ? "is-pending"
                      : hasCompleted
                        ? "is-completed"
                        : "is-appointment"
                  }${selected ? " is-on-selected" : ""}`}
                />
              )}
            </button>
          );
        })}
      </div>

      <footer className="appointmentCalendar__footer">
        <span className="appointmentCalendar__legend">
          <i className="appointmentCalendar__legend-dot is-appointment" />
          Appointments ({monthAppointments.length})
        </span>

        <span className="appointmentCalendar__legend">
          <i className="appointmentCalendar__legend-dot is-completed" />
          Completed ({completedCount})
        </span>

        <span className="appointmentCalendar__legend">
          <i className="appointmentCalendar__legend-dot is-pending" />
          Pending ({pendingCount})
        </span>
      </footer>
    </section>
  );
}
