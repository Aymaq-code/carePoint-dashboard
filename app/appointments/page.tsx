import AppointmentStatus from "@/components/AppointmentStatus";
import DashboardServerLabel from "@/components/ui/DashboardServerLabel";
import AppointmentsTable from "@/components/appointments/AppointmentsTable";
import ClinicInsights from "@/components/home/ClinicInsights";

export default function Appointments() {
  return (
    <section className="appointments">
      <DashboardServerLabel
        title="Appointments Management"
        text="Manage all clinic appointments from here."
      />

      <AppointmentStatus />
      <AppointmentsTable />
      <ClinicInsights />
    </section>
  );
}
