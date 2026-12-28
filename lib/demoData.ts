import {
  CalendarDays,
  UsersRound,
  Stethoscope,
  Star,
  ChartNoAxesColumnIncreasing,
  Clock3,
  CircleCheck,
} from "lucide-react";
import type { Patient } from "@/app/types/types";

export const patientsData: Patient[] = [
  {
    id: 1,
    appointmentDate: "2026-12-20",
    name: "Maryam Ahmad",
    age: 28,
    gender: "Female",
    phone: "+93 700 123 456",
    service: "General Checkup",
    doctor: "Dr. Ahmad",
    appointment: "09:00 AM",
    status: "Confirmed",
  },
  {
    id: 2,
    appointmentDate: "2026-12-20",
    name: "Ahmad Khan",
    age: 35,
    gender: "Male",
    phone: "+93 701 234 567",
    service: "Dental Care",
    doctor: "Dr. Sarah",
    appointment: "10:30 AM",
    status: "Confirmed",
  },
  {
    id: 3,
    appointmentDate: "2026-12-21",
    name: "Ali Rahimi",
    age: 12,
    gender: "Male",
    phone: "+93 702 345 678",
    service: "Pediatric Checkup",
    doctor: "Dr. Ahmad",
    appointment: "12:00 PM",
    status: "Pending",
  },
  {
    id: 4,
    appointmentDate: "2026-12-22",
    name: "Zahra Mohammad",
    age: 26,
    gender: "Female",
    phone: "+93 703 456 789",
    service: "Women's Health",
    doctor: "Dr. Sarah",
    appointment: "02:30 PM",
    status: "Confirmed",
  },
  {
    id: 5,
    appointmentDate: "2026-12-23",
    name: "Haji Abdul Karim",
    age: 58,
    gender: "Male",
    phone: "+93 704 567 890",
    service: "Follow-up",
    doctor: "Dr. Ahmad",
    appointment: "04:00 PM",
    status: "Checked In",
  },
  {
    id: 6,
    appointmentDate: "2026-12-24",
    name: "Fatima Noor",
    age: 31,
    gender: "Female",
    phone: "+93 705 678 901",
    service: "Cardiology",
    doctor: "Dr. Hamid",
    appointment: "09:30 AM",
    status: "Confirmed",
  },
  {
    id: 7,
    appointmentDate: "2026-12-25",
    name: "Omar Abdullah",
    age: 42,
    gender: "Male",
    phone: "+93 706 789 012",
    service: "Eye Examination",
    doctor: "Dr. Sarah",
    appointment: "11:00 AM",
    status: "Cancelled",
  },
  {
    id: 8,
    appointmentDate: "2026-12-26",
    name: "Amina Hakimi",
    age: 24,
    gender: "Female",
    phone: "+93 707 890 123",
    service: "Dermatology",
    doctor: "Dr. Hamid",
    appointment: "03:00 PM",
    status: "Pending",
  },
];

export const dashboardStats = [
  {
    id: 1,
    title: "Today's Appointments",
    value: 24,
    percentage: 12,
    trend: "up",
    icon: CalendarDays,
    color: "primary",
  },
  {
    id: 2,
    title: "Total Patients",
    value: 186,
    percentage: 8,
    trend: "up",
    icon: UsersRound,
    color: "secondary",
  },
  {
    id: 3,
    title: "Doctors",
    value: 12,
    percentage: 5,
    trend: "up",
    icon: Stethoscope,
    color: "accent",
  },
  {
    id: 4,
    title: "Patient Rating",
    value: 4.8,
    percentage: 0,
    trend: "neutral",
    icon: Star,
    color: "warning",
  },
];

// Get values from dashboardStats
const todayAppointments =
  dashboardStats.find((stat) => stat.title === "Today's Appointments")?.value ??
  0;

const totalPatients =
  dashboardStats.find((stat) => stat.title === "Total Patients")?.value ?? 0;

// Get patient data by status
export const confirmedPatients = patientsData.filter(
  (patient) => patient.status === "Confirmed",
);

export const pendingPatients = patientsData.filter(
  (patient) => patient.status === "Pending",
);

// Appointment statistics
export const appointmentStats = [
  {
    id: 1,
    title: "Today's Appointments",
    value: todayAppointments,
    percentage: 12,
    icon: CalendarDays,
    trend: "up",
    color: "primary",
  },
  {
    id: 2,
    title: "Total Patients",
    value: totalPatients,
    icon: UsersRound,
    percentage: 8,
    trend: "up",
    color: "secondary",
  },
  {
    id: 3,
    title: "Confirmed",
    value: confirmedPatients.length,
    icon: CircleCheck,
    percentage: 5,
    trend: "up",
    color: "accent",
  },
  {
    id: 4,
    title: "Pending",
    value: pendingPatients.length,
    percentage: 3,
    icon: Clock3,
    trend: "up",
    color: "warning",
  },
];

export const clinicInsights = [
  {
    id: 1,
    value: "+24%",
    label: "More Appointments",
    detail: "than last month",
    icon: ChartNoAxesColumnIncreasing,
    tone: "blue",
  },
  {
    id: 2,
    value: "95%",
    label: "On-Time Attendance",
    detail: "",
    icon: Clock3,
    tone: "cyan",
  },
  {
    id: 3,
    value: "2,480",
    label: "Total Visits",
    detail: "",
    icon: UsersRound,
    tone: "violet",
  },
];
