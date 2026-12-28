import { NavlinksTypes, QuickLinksProps } from "@/app/types/types";
import {
  House,
  CalendarDays,
  UsersRound,
  Stethoscope,
  BriefcaseMedical,
  ChartNoAxesCombined,
  Settings,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

export const Navlinks: NavlinksTypes[] = [
  { label: "Dashboard", href: "/", icon: House },
  { label: "Appointments", href: "/appointments", icon: CalendarDays },
  { label: "Patients", href: "/patients", icon: UsersRound },
  { label: "Doctors", href: "/doctors", icon: Stethoscope },
  { label: "Services", href: "/services", icon: BriefcaseMedical },
  { label: "Reports", href: "/reports", icon: ChartNoAxesCombined },
  { label: "Settings", href: "/settings", icon: Settings },
];

// Book appointment
export const QuickLinks: QuickLinksProps[] = [
  { label: "View Patients", icon: UsersRound, href: "/patients" },
  { label: "Manage Doctors", icon: Stethoscope, href: "/doctors" },
  {
    label: "View Reports",
    icon: ChartNoAxesColumnIncreasing,
    href: "/reports",
  },
];

//Dashboard footer
export const toneStyles: Record<string, string> = {
  blue: "is-blue",
  cyan: "is-cyan",
  violet: "is-violet",
};
