import Link from "next/link";
import {
  Calendar,
  Clock,
  Star,
  Users,
  ChevronRight,
  Search,
} from "lucide-react";
import { Header } from "@/components/dashboard/header";
import { StatsCard } from "@/components/dashboard/stats-card";
import { AppointmentCard } from "@/components/appointments/appointment-card";
import { DoctorCard } from "@/components/doctors/doctor-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  appointments,
  doctors,
  getDoctorById,
  dashboardStats,
  currentPatient,
} from "@/lib/mock-data";

export default function PatientDashboard() {
  const stats = dashboardStats.patient;
  const patientAppointments = appointments.filter(
    (a) => a.patientId === currentPatient.id
  );
  const upcomingAppointments = patientAppointments
    .filter((a) => a.status === "confirmed" || a.status === "pending")
    .slice(0, 3);
  const recommendedDoctors = doctors.slice(0, 2);

  return (
    <>
      <Header
        breadcrumbs={[
          { label: "Patient", href: "/patient" },
          { label: "Dashboard" },
        ]}
      />

      <div className="flex-1 space-y-6 p-4 md:p-6">
        {/* Welcome Section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Welcome back, {currentPatient.name.split(" ")[0]}!
            </h1>
            <p className="text-muted-foreground">
              Here&apos;s an overview of your health journey
            </p>
          </div>
          <Button asChild>
            <Link href="/patient/doctors">
              <Search className="mr-2 h-4 w-4" />
              Find a Doctor
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Upcoming Appointments"
            value={stats.upcomingAppointments}
            icon={<Calendar className="h-5 w-5" />}
            description="This week"
          />
          <StatsCard
            title="Completed Visits"
            value={stats.completedAppointments}
            icon={<Clock className="h-5 w-5" />}
            trend={{ value: 12, isPositive: true }}
            description="vs last month"
          />
          <StatsCard
            title="Doctors Visited"
            value={stats.totalDoctorsVisited}
            icon={<Users className="h-5 w-5" />}
          />
          <StatsCard
            title="Pending Reviews"
            value={stats.pendingReviews}
            icon={<Star className="h-5 w-5" />}
            description="Leave a review"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Upcoming Appointments */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Upcoming Appointments</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/patient/appointments">
                  View all
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingAppointments.length > 0 ? (
                upcomingAppointments.map((appointment) => (
                  <AppointmentCard
                    key={appointment.id}
                    appointment={appointment}
                    doctor={getDoctorById(appointment.doctorId)}
                    variant="patient"
                  />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Calendar className="h-12 w-12 text-muted-foreground/50" />
                  <h3 className="mt-4 font-semibold">No upcoming appointments</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Book an appointment with a doctor to get started
                  </p>
                  <Button className="mt-4" asChild>
                    <Link href="/patient/doctors">Find a Doctor</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
              <Button variant="outline" className="justify-start h-auto py-3" asChild>
                <Link href="/patient/doctors">
                  <Search className="mr-3 h-4 w-4 text-primary" />
                  <div className="text-left">
                    <p className="font-medium">Find Doctors</p>
                    <p className="text-xs text-muted-foreground">
                      Search by specialty or name
                    </p>
                  </div>
                </Link>
              </Button>
              <Button variant="outline" className="justify-start h-auto py-3" asChild>
                <Link href="/patient/appointments">
                  <Calendar className="mr-3 h-4 w-4 text-primary" />
                  <div className="text-left">
                    <p className="font-medium">My Appointments</p>
                    <p className="text-xs text-muted-foreground">
                      View and manage appointments
                    </p>
                  </div>
                </Link>
              </Button>
              <Button variant="outline" className="justify-start h-auto py-3" asChild>
                <Link href="/patient/reviews">
                  <Star className="mr-3 h-4 w-4 text-primary" />
                  <div className="text-left">
                    <p className="font-medium">My Reviews</p>
                    <p className="text-xs text-muted-foreground">
                      Rate your recent visits
                    </p>
                  </div>
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recommended Doctors */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recommended Doctors</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/patient/doctors">
                See all doctors
                <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            {recommendedDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
