"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Star,
  Users,
  ChevronRight,
  Search,
  Loader2,
} from "lucide-react";
import { Header } from "@/components/dashboard/header";
import { StatsCard } from "@/components/dashboard/stats-card";
import { AppointmentCard } from "@/components/appointments/appointment-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiClient } from "@/lib/api-client";

// ─── Types ────────────────────────────────────────────────────────────────────

interface AppointmentDoctor {
  userId: string;
  name: string;
  specialization: string;
  wilaya: string | null;
  avatarUrl: string | null;
  ratingAverage: string;
  totalReviews: number;
  experienceYears: number;
}

interface Appointment {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  status: string;
  reason?: string | null;
  paymentStatus: string;
  notes?: string | null;
  cancellationReason?: string | null;
  doctor: AppointmentDoctor;
  payment: null | { amount: string; currency: string; status: string };
}

interface UpcomingResponse {
  appointments: Appointment[];
  total: number;
  totalThisWeek: number;
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export default function PatientDashboard() {
  const [userName, setUserName] = useState("there");

  const [doctorVisits, setDoctorVisits] = useState<number | null>(null);
  const [completedVisits, setCompletedVisits] = useState<number | null>(null);
  const [reviewsCount, setReviewsCount] = useState<number | null>(null);
  const [upcomingThisWeek, setUpcomingThisWeek] = useState<number | null>(null);
  const [upcomingAppointments, setUpcomingAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        const user = JSON.parse(stored);
        if (user?.name) setUserName(user.name.split(" ")[0]);
        else if (user?.email) setUserName(user.email.split("@")[0]);
      } catch {
        // ignore
      }
    }

    const fetchAll = async () => {
      setIsLoading(true);
      try {
        const [visitsRes, completedRes, reviewsRes, upcomingRaw] =
          await Promise.all([
            apiClient<{ count: number }>("/appointments/stats/doctor-visits"),
            apiClient<{ count: number }>("/appointments/stats/completed"),
            apiClient<{ count: number }>("/patients/reviews/count"),
            apiClient<Appointment[] | UpcomingResponse>("/appointments/my/upcoming"),
          ]);

        setDoctorVisits(visitsRes.count);
        setCompletedVisits(completedRes.count);
        setReviewsCount(reviewsRes.count);

        // Handle both array response and wrapped object response
        const appointments: Appointment[] = Array.isArray(upcomingRaw)
          ? upcomingRaw
          : (upcomingRaw as UpcomingResponse).appointments ?? [];

        const thisWeek: number = Array.isArray(upcomingRaw)
          ? upcomingRaw.filter((a) => {
              const endOfWeek = new Date();
              endOfWeek.setDate(endOfWeek.getDate() + 7);
              return new Date(a.date) <= endOfWeek;
            }).length
          : (upcomingRaw as UpcomingResponse).totalThisWeek ?? 0;

        setUpcomingThisWeek(thisWeek);
        setUpcomingAppointments(appointments.slice(0, 3));
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAll();
  }, []);

  return (
    <>
      <Header
        breadcrumbs={[
          { label: "Patient", href: "/patient" },
          { label: "Dashboard" },
        ]}
      />

      <div className="flex-1 space-y-6 p-4 md:p-6">
        {/* Welcome */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Welcome back, {userName}!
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
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Upcoming Appointments"
              value={upcomingThisWeek ?? 0}
              icon={<Calendar className="h-5 w-5" />}
              description="This week"
            />
            <StatsCard
              title="Completed Visits"
              value={completedVisits ?? 0}
              icon={<Clock className="h-5 w-5" />}
              description="Total completed"
            />
            <StatsCard
              title="Doctors Visited"
              value={doctorVisits ?? 0}
              icon={<Users className="h-5 w-5" />}
            />
            <StatsCard
              title="My Reviews"
              value={reviewsCount ?? 0}
              icon={<Star className="h-5 w-5" />}
              description="Reviews written"
            />
          </div>
        )}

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
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
              ) : upcomingAppointments.length > 0 ? (
                upcomingAppointments.map((appointment) => (
                  <AppointmentCard
                    key={appointment.id}
                    appointment={appointment}
                    doctor={appointment.doctor}
                    variant="patient"
                    showActions={false}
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
              <Button
                variant="outline"
                className="justify-start h-auto py-3"
                asChild
              >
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
              <Button
                variant="outline"
                className="justify-start h-auto py-3"
                asChild
              >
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
              <Button
                variant="outline"
                className="justify-start h-auto py-3"
                asChild
              >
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
      </div>
    </>
  );
}