"use client";

import { CalendarDays, Filter, Search } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import type { AppointmentStatus } from "@/app/types/types";

type AppointmentsTableToolbarProps = {
  doctors: string[];
  statuses: AppointmentStatus[];

  status: "all" | AppointmentStatus;
  setStatus: Dispatch<SetStateAction<"all" | AppointmentStatus>>;

  doctor: string;
  setDoctor: Dispatch<SetStateAction<string>>;

  date: string;
  setDate: Dispatch<SetStateAction<string>>;

  search: string;
  setSearch: Dispatch<SetStateAction<string>>;

  setPage: Dispatch<SetStateAction<number>>;
};

export default function AppointmentsTableToolbar({
  doctors,
  statuses,
  status,
  setStatus,
  doctor,
  setDoctor,
  date,
  setDate,
  search,
  setSearch,
  setPage,
}: AppointmentsTableToolbarProps) {
  return (
    <div className="appointmentsTable__toolbar">
      {/* Status filter */}
      <label className="appointmentsTable__select">
        <Filter aria-hidden="true" />
        <span className="visually-hidden">Filter by status</span>

        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value as "all" | AppointmentStatus);
            setPage(1);
          }}>
          <option value="all">All Status</option>

          {statuses.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>

      {/* Doctor filter */}
      <label className="appointmentsTable__select">
        <span className="appointmentsTable__doctorMark" aria-hidden="true">
          ✦
        </span>

        <span className="visually-hidden">Filter by doctor</span>

        <select
          value={doctor}
          onChange={(event) => {
            setDoctor(event.target.value);
            setPage(1);
          }}>
          <option value="all">All Doctors</option>

          {doctors.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>

      {/* Date filter */}
      <label className={`appointmentsTable__select ${date ? "has-value" : ""}`}>
        <CalendarDays aria-hidden="true" />
        <span className="visually-hidden">Filter by appointment date</span>

        <input
          type="date"
          value={date}
          onChange={(event) => {
            setDate(event.target.value);
            setPage(1);
          }}
        />
      </label>

      {date && (
        <button
          className="appointmentsTable__clearDate"
          type="button"
          onClick={() => {
            setDate("");
            setPage(1);
          }}>
          Clear date
        </button>
      )}

      {/* Search */}
      <label className="appointmentsTable__search">
        <Search aria-hidden="true" />
        <span className="visually-hidden">Search by patient name</span>

        <input
          type="search"
          placeholder="Search by patient name…"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
        />
      </label>
    </div>
  );
}
