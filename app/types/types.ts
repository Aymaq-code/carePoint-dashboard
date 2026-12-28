import type { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

// Main page layout type
export type MainLayout = {
  children: ReactNode;
};

export type RootLayoutProps = Readonly<{ children: React.ReactNode }>;

export type NavlinksTypes = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type AppointmentStatus =
  | "Confirmed"
  | "Pending"
  | "Checked In"
  | "Cancelled";

export type Patient = {
  id: number;
  appointmentDate: string;
  name: string;
  age: number;
  gender: "Female" | "Male";
  phone: string;
  service: string;
  doctor: string;
  appointment: string;
  status: AppointmentStatus;
};

// Empty msg props
export type EmptyMsgProps = {
  title: string;
  msg?: string;
  width?: number | "100%";
};

// Book appointments props

export type QuickLinksProps = {
  label: string;
  icon: LucideIcon;
  href: string;
};
