import Link from "next/link";
import {
  Calendar,
  Clock,
  Wallet,
  Users,
  ChevronRight,
  TrendingUp,
  Star,
} from "lucide-react";
import { Header } from "@/components/dashboard/header";
import { StatsCard } from "@/components/dashboard/stats-card";
import { AppointmentCard } from "@/components/appointments/appointment-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  appointments,
  getPatientById,
  dashboardStats,
  currentDoctor,
  formatCurrency,
} from "@/lib/mock-data";

export default function DoctorDashboard() {
  const stats = dashboardStats.doctor;
  const doctorAppointments = appointments.filter(
    (a) => a.doctorId === currentDoctor.id
  );
  const todayAppointments = doctorAppointments
    .filter((a) => a.status === "confirmed" || a.status === "pending")
    .slice(0, 4);

  // Mock recent patients
  const recentPatients = [
    getPatientById("pat-1"),
    getPatientById("pat-2"),
    getPatientById("pat-3"),
  ].filter(Boolean);

  return (
    <>
      <Header
        breadcrumbs={[
          { label: "Doctor", href: "/doctor" },
          { label: "Dashboard" },
        ]}
      />

      <div className="flex-1 space-y-6 p-4 md:p-6">
        {/* Welcome Section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Welcome, Dr. {currentDoctor.name.split(" ").pop()}!
            </h1>
            <p className="text-muted-foreground">
              Here&apos;s your practice overview for today
            </p>
          </div>
          <Button asChild>
            <Link href="/doctor/appointments">
              <Calendar className="mr-2 h-4 w-4" />
              View Calendar
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Today&apos;s Appointments"
            value={stats.todayAppointments}
            icon={<Calendar className="h-5 w-5" />}
            description="scheduled for today"
          />
          <StatsCard
            title="This Week"
            value={stats.weekAppointments}
            icon={<Clock className="h-5 w-5" />}
            trend={{ value: 8, isPositive: true }}
            description="vs last week"
          />
          <StatsCard
            title="Monthly Earnings"
            value={formatCurrency(stats.monthlyEarnings)}
            icon={<Wallet className="h-5 w-5" />}
            trend={{ value: 15, isPositive: true }}
            description="vs last month"
          />
          <StatsCard
            title="Total Patients"
            value={stats.totalPatients}
            icon={<Users className="h-5 w-5" />}
            trend={{ value: 5, isPositive: true }}
            description="new this month"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Today's Schedule */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Today&apos;s Schedule</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/doctor/appointments">
                  View all
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {todayAppointments.length > 0 ? (
                todayAppointments.map((appointment) => (
                  <AppointmentCard
                    key={appointment.id}
                    appointment={appointment}
                    patient={getPatientById(appointment.patientId)}
                    variant="doctor"
                  />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Calendar className="h-12 w-12 text-muted-foreground/50" />
                  <h3 className="mt-4 font-semibold">No appointments today</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Enjoy your day off or check upcoming appointments
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Performance Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-3xl font-bold">
                    <Star className="h-6 w-6 fill-accent text-accent" />
                    {stats.rating}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <p className="font-medium text-foreground">Excellent</p>
                    <p>Based on {currentDoctor.reviewCount} reviews</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Appointment completion</span>
                    <span className="font-medium">94%</span>
                  </div>
                  <Progress value={94} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Patient satisfaction</span>
                    <span className="font-medium">98%</span>
                  </div>
                  <Progress value={98} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Recent Patients */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Patients</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentPatients.map((patient) => (
                  <div
                    key={patient?.id}
                    className="flex items-center gap-3 rounded-lg border p-3"
                  >
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={patient?.avatar} alt={patient?.name} />
                      <AvatarFallback>
                        {patient?.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{patient?.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Last visit: 2 days ago
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2">
                <Button
                  variant="outline"
                  className="justify-start h-auto py-3"
                  asChild
                >
                  <Link href="/doctor/availability">
                    <Clock className="mr-3 h-4 w-4 text-primary" />
                    <div className="text-left">
                      <p className="font-medium">Manage Availability</p>
                      <p className="text-xs text-muted-foreground">
                        Update your schedule
                      </p>
                    </div>
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="justify-start h-auto py-3"
                  asChild
                >
                  <Link href="/doctor/earnings">
                    <TrendingUp className="mr-3 h-4 w-4 text-primary" />
                    <div className="text-left">
                      <p className="font-medium">View Earnings</p>
                      <p className="text-xs text-muted-foreground">
                        Revenue & analytics
                      </p>
                    </div>
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
