"use client";

import { useState, useEffect, useMemo } from "react";
import { Header } from "@/components/dashboard/header";
import { AppointmentCard } from "@/components/appointments/appointment-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Plus, Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";
import { apiClient } from "@/lib/api-client";

// Shape returned by GET /appointments/my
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

interface AppointmentPayment {
  id: string;
  amount: string;
  currency: string;
  status: string;
  paidAt: string;
}

interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: string;
  reason: string;
  paymentStatus: string;
  notes: string | null;
  cancelledAt: string | null;
  cancellationReason: string | null;
  doctor: AppointmentDoctor;
  payment: AppointmentPayment | null;
}

const tabs: { value: string; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

export default function PatientAppointmentsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAppointments = async () => {
      setIsLoading(true);
      setError("");
      try {
        const data = await apiClient<Appointment[]>("/appointments/my");
        // Sort newest first
        const sorted = data.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        setAppointments(sorted);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load appointments");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const filteredAppointments = useMemo(() => {
    if (activeTab === "all") return appointments;
    return appointments.filter((a) => a.status === activeTab);
  }, [appointments, activeTab]);

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: appointments.length };
    appointments.forEach((a) => {
      result[a.status] = (result[a.status] || 0) + 1;
    });
    return result;
  }, [appointments]);

  return (
    <>
      <Header
        breadcrumbs={[
          { label: "Patient", href: "/patient" },
          { label: "My Appointments" },
        ]}
      />

      <div className="flex-1 space-y-6 p-4 md:p-6">
        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">My Appointments</h1>
            <p className="text-muted-foreground">
              View and manage your medical appointments
            </p>
          </div>
          <Button asChild>
            <Link href="/patient/doctors">
              <Plus className="mr-2 h-4 w-4" />
              Book Appointment
            </Link>
          </Button>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        )}

        {/* Error */}
        {!isLoading && error && (
          <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
            <AlertCircle className="h-10 w-10 text-destructive" />
            <p className="text-sm text-destructive">{error}</p>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Try again
            </Button>
          </div>
        )}

        {/* Tabs */}
        {!isLoading && !error && (
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:inline-grid">
              {tabs.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value} className="gap-1">
                  {tab.label}
                  {counts[tab.value] !== undefined && (
                    <span className="hidden sm:inline text-xs text-muted-foreground">
                      ({counts[tab.value] || 0})
                    </span>
                  )}
                </TabsTrigger>
              ))}
            </TabsList>

            {tabs.map((tab) => (
              <TabsContent key={tab.value} value={tab.value} className="mt-6">
                {filteredAppointments.length > 0 ? (
                  <div className="space-y-3">
                    {filteredAppointments.map((appointment) => (
                      <AppointmentCard
                        key={appointment.id}
                        appointment={appointment}
                        doctor={appointment.doctor}
                        variant="patient"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <Calendar className="h-16 w-16 text-muted-foreground/30" />
                    <h3 className="mt-4 text-lg font-semibold">
                      No {activeTab !== "all" ? activeTab : ""} appointments
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                      {activeTab === "all"
                        ? "You haven't booked any appointments yet. Find a doctor to get started."
                        : `You don't have any ${activeTab} appointments.`}
                    </p>
                    {activeTab === "all" && (
                      <Button className="mt-4" asChild>
                        <Link href="/patient/doctors">Find a Doctor</Link>
                      </Button>
                    )}
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        )}
      </div>
    </>
  );
}