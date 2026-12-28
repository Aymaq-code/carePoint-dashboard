"use client";

import { useMemo, useState, type FormEvent } from "react";
import { CalendarDays, Eye, Pencil, Trash2, X } from "lucide-react";

import { patientsData } from "@/lib/demoData";
import type { AppointmentStatus, Patient } from "@/app/types/types";
import AppointmentsTableToolbar from "./AppointmentsTableToolbar";
import Pagination from "./Pagination";

const PAGE_SIZE = 6;

export const statuses: AppointmentStatus[] = [
  "Confirmed",
  "Checked In",
  "Pending",
  "Cancelled",
];

const statusClass: Record<AppointmentStatus, string> = {
  Confirmed: "confirmed",
  Pending: "pending",
  "Checked In": "checkedIn",
  Cancelled: "cancelled",
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function AppointmentsTable() {
  const [appointments, setAppointments] = useState<Patient[]>(patientsData);

  // Filters
  const [status, setStatus] = useState<"all" | AppointmentStatus>("all");
  const [doctor, setDoctor] = useState("all");
  const [date, setDate] = useState("");
  const [search, setSearch] = useState("");

  // Pagination and dialogs
  const [page, setPage] = useState(1);
  const [viewing, setViewing] = useState<Patient | null>(null);
  const [editing, setEditing] = useState<Patient | null>(null);

  const doctors = useMemo(
    () => [...new Set(appointments.map((item) => item.doctor))].sort(),
    [appointments],
  );

  // Filter appointments
  const filtered = useMemo(
    () =>
      appointments.filter((item) => {
        const query = search.trim().toLowerCase();

        return (
          (status === "all" || item.status === status) &&
          (doctor === "all" || item.doctor === doctor) &&
          (!date || item.appointmentDate === date) &&
          (!query || item.name.toLowerCase().includes(query))
        );
      }),
    [appointments, date, doctor, search, status],
  );

  // Pagination
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  const changePage = (nextPage: number) =>
    setPage(Math.max(1, Math.min(pageCount, nextPage)));

  // Update appointment
  const updateAppointment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!editing) return;

    const form = new FormData(event.currentTarget);

    setAppointments((current) =>
      current.map((item) =>
        item.id === editing.id
          ? {
              ...item,
              doctor: String(form.get("doctor")),
              service: String(form.get("service")),
              appointmentDate: String(form.get("date")),
              appointment: String(form.get("time")),
              status: String(form.get("status")) as AppointmentStatus,
            }
          : item,
      ),
    );

    setEditing(null);
  };

  return (
    <section className="appointmentsTable" aria-label="Appointments list">
      <AppointmentsTableToolbar
        doctors={doctors}
        statuses={statuses}
        status={status}
        setStatus={setStatus}
        doctor={doctor}
        setDoctor={setDoctor}
        date={date}
        setDate={setDate}
        search={search}
        setSearch={setSearch}
        setPage={setPage}
      />

      <div className="appointmentsTable__tableWrap">
        <table>
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Patient</th>
              <th scope="col">Doctor</th>
              <th scope="col">Service</th>
              <th scope="col">Date &amp; Time</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>

          <tbody>
            {visible.map((appointment, index) => (
              <tr key={appointment.id}>
                <td data-label="#">{startIndex + index + 1}</td>

                <td data-label="Patient">
                  <span
                    className={`appointmentsTable__patientAvatar tone-${appointment.id % 5}`}>
                    {initials(appointment.name)}
                  </span>

                  <span className="appointmentsTable__patientName">
                    {appointment.name}
                  </span>
                </td>

                <td data-label="Doctor">{appointment.doctor}</td>
                <td data-label="Service">{appointment.service}</td>

                <td data-label="Date & Time">
                  <span className="appointmentsTable__date">
                    <CalendarDays aria-hidden="true" />
                    {formatDate(appointment.appointmentDate)}
                    <span aria-hidden="true"> · </span>
                    {appointment.appointment}
                  </span>
                </td>

                <td data-label="Status">
                  <span
                    className={`appointmentsTable__status is-${statusClass[appointment.status]}`}>
                    <i aria-hidden="true" />
                    {appointment.status}
                  </span>
                </td>

                <td data-label="Actions">
                  <div className="appointmentsTable__actions">
                    <button
                      type="button"
                      aria-label={`View ${appointment.name}`}
                      title="View"
                      onClick={() => setViewing(appointment)}>
                      <Eye />
                    </button>

                    <button
                      type="button"
                      aria-label={`Edit ${appointment.name}`}
                      title="Edit"
                      onClick={() => setEditing(appointment)}>
                      <Pencil />
                    </button>

                    <button
                      type="button"
                      aria-label={`Delete ${appointment.name}`}
                      title="Delete"
                      onClick={() => {
                        if (
                          window.confirm(
                            `Delete the appointment for ${appointment.name}?`,
                          )
                        ) {
                          setAppointments((current) =>
                            current.filter(
                              (item) => item.id !== appointment.id,
                            ),
                          );
                        }
                      }}>
                      <Trash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {visible.length === 0 && (
              <tr>
                <td className="appointmentsTable__empty" colSpan={7}>
                  No appointments match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Pagination
        total={filtered.length}
        page={currentPage}
        pageCount={pageCount}
        pageSize={PAGE_SIZE}
        onPageChange={changePage}
      />

      {(viewing || editing) && (
        <div
          className="appointmentsTable__backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setViewing(null);
              setEditing(null);
            }
          }}>
          <section
            className="appointmentsTable__dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-dialog-title">
            <button
              className="appointmentsTable__close"
              type="button"
              aria-label="Close dialog"
              onClick={() => {
                setViewing(null);
                setEditing(null);
              }}>
              <X />
            </button>

            {viewing && (
              <>
                <p className="appointmentsTable__dialogEyebrow">
                  Appointment details
                </p>

                <h2 id="appointment-dialog-title">{viewing.name}</h2>

                <dl>
                  <div>
                    <dt>Doctor</dt>
                    <dd>{viewing.doctor}</dd>
                  </div>

                  <div>
                    <dt>Service</dt>
                    <dd>{viewing.service}</dd>
                  </div>

                  <div>
                    <dt>Date &amp; time</dt>
                    <dd>
                      {formatDate(viewing.appointmentDate)} ·{" "}
                      {viewing.appointment}
                    </dd>
                  </div>

                  <div>
                    <dt>Status</dt>
                    <dd>{viewing.status}</dd>
                  </div>
                </dl>
              </>
            )}

            {editing && (
              <>
                <p className="appointmentsTable__dialogEyebrow">
                  Update appointment
                </p>

                <h2 id="appointment-dialog-title">{editing.name}</h2>

                <form
                  className="appointmentsTable__editForm"
                  onSubmit={updateAppointment}>
                  <label>
                    Doctor
                    <select name="doctor" defaultValue={editing.doctor}>
                      {doctors.map((value) => (
                        <option key={value}>{value}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Service
                    <input
                      name="service"
                      defaultValue={editing.service}
                      required
                    />
                  </label>

                  <label>
                    Date
                    <input
                      name="date"
                      type="date"
                      defaultValue={editing.appointmentDate}
                      required
                    />
                  </label>

                  <label>
                    Time
                    <input
                      name="time"
                      defaultValue={editing.appointment}
                      required
                    />
                  </label>

                  <label>
                    Status
                    <select name="status" defaultValue={editing.status}>
                      {statuses.map((value) => (
                        <option key={value}>{value}</option>
                      ))}
                    </select>
                  </label>

                  <div className="appointmentsTable__dialogActions">
                    <button type="button" onClick={() => setEditing(null)}>
                      Cancel
                    </button>

                    <button type="submit">Save changes</button>
                  </div>
                </form>
              </>
            )}
          </section>
        </div>
      )}
    </section>
  );
}
