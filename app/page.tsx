import AppointmentCalender from "@/components/home/AppointmentCalender";
import DashboardLabel from "@/components/home/DashboardLabel";
import DashboardStatus from "@/components/home/DashboardStatus";
import UpcommingAppointments from "@/components/home/UpcommingAppointments";
import BookAppointment from "@/components/home/BookAppointment";
import ClinicInsights from "@/components/home/ClinicInsights";

export default function Home() {
  return (
    <section className="home">
      <DashboardLabel />
      <DashboardStatus />
      <div className="home_row">
        <AppointmentCalender />
        <UpcommingAppointments />
        <BookAppointment />
      </div>
      <ClinicInsights />
    </section>
  );
}
