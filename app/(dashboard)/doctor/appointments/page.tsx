"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/dashboard/header";
import { AppointmentCard } from "@/components/appointments/appointment-card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  appointments,
  currentDoctor,
  getPatientById,
} from "@/lib/mock-data";
import { CalendarDays, List } from "lucide-react";
import { format, isSameDay, parseISO, startOfDay } from "date-fns";

export default function DoctorAppointmentsPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [view, setView] = useState<"calendar" | "list">("calendar");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const doctorAppointments = useMemo(() => {
    return appointments
      .filter((a) => a.doctorId === currentDoctor.id)
      .sort((a, b) => {
        const dateCompare =
          new Date(a.date).getTime() - new Date(b.date).getTime();
        if (dateCompare !== 0) return dateCompare;
        return a.startTime.localeCompare(b.startTime);
      });
  }, []);

  const filteredAppointments = useMemo(() => {
    let filtered = doctorAppointments;

    if (statusFilter !== "all") {
      filtered = filtered.filter((a) => a.status === statusFilter);
    }

    if (view === "calendar" && selectedDate) {
      filtered = filtered.filter((a) =>
        isSameDay(parseISO(a.date), selectedDate)
      );
    }

    return filtered;
  }, [doctorAppointments, statusFilter, view, selectedDate]);

  // Get dates with appointments for calendar highlighting
  const appointmentDates = useMemo(() => {
    return doctorAppointments.map((a) => parseISO(a.date));
  }, [doctorAppointments]);

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: doctorAppointments.length };
    doctorAppointments.forEach((a) => {
      result[a.status] = (result[a.status] || 0) + 1;
    });
    return result;
  }, [doctorAppointments]);

  return (
    <>
      <Header
        breadcrumbs={[
          { label: "Doctor", href: "/doctor" },
          { label: "Appointments" },
        ]}
      />

      <div className="flex-1 space-y-6 p-4 md:p-6">
        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Appointments</h1>
            <p className="text-muted-foreground">
              Manage and view your patient appointments
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={view === "calendar" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("calendar")}
            >
              <CalendarDays className="mr-2 h-4 w-4" />
              Calendar
            </Button>
            <Button
              variant={view === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("list")}
            >
              <List className="mr-2 h-4 w-4" />
              List
            </Button>
          </div>
        </div>

        {view === "calendar" ? (
          <div className="grid gap-6 lg:grid-cols-[350px_1fr]">
            {/* Calendar */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Select Date</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                  modifiers={{
                    hasAppointment: appointmentDates,
                  }}
                  modifiersClassNames={{
                    hasAppointment:
                      "bg-primary/10 font-medium text-primary hover:bg-primary/20",
                  }}
                />
                <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <div className="h-3 w-3 rounded bg-primary/10" />
                    <span>Has appointments</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Appointments for selected date */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>
                    {selectedDate
                      ? format(selectedDate, "EEEE, MMMM d")
                      : "Select a date"}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {filteredAppointments.length} appointment
                    {filteredAppointments.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {filteredAppointments.length > 0 ? (
                  filteredAppointments.map((appointment) => (
                    <AppointmentCard
                      key={appointment.id}
                      appointment={appointment}
                      patient={getPatientById(appointment.patientId)}
                      variant="doctor"
                    />
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <CalendarDays className="h-12 w-12 text-muted-foreground/30" />
                    <h3 className="mt-4 font-semibold">
                      No appointments on this date
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Select another date or check your availability settings
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        ) : (
          /* List View */
          <div className="space-y-4">
            {/* Status Filter */}
            <div className="flex flex-wrap gap-2">
              {[
                { value: "all", label: "All" },
                { value: "pending", label: "Pending" },
                { value: "confirmed", label: "Confirmed" },
                { value: "completed", label: "Completed" },
                { value: "cancelled", label: "Cancelled" },
              ].map((status) => (
                <Button
                  key={status.value}
                  variant={statusFilter === status.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setStatusFilter(status.value)}
                >
                  {status.label}
                  {counts[status.value] !== undefined && (
                    <Badge
                      variant="secondary"
                      className="ml-2 h-5 px-1.5 text-xs"
                    >
                      {counts[status.value] || 0}
                    </Badge>
                  )}
                </Button>
              ))}
            </div>

            {/* Appointments List */}
            {filteredAppointments.length > 0 ? (
              <div className="space-y-3">
                {filteredAppointments.map((appointment) => (
                  <AppointmentCard
                    key={appointment.id}
                    appointment={appointment}
                    patient={getPatientById(appointment.patientId)}
                    variant="doctor"
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CalendarDays className="h-16 w-16 text-muted-foreground/30" />
                <h3 className="mt-4 text-lg font-semibold">No appointments</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                  {statusFilter !== "all"
                    ? `You don't have any ${statusFilter} appointments.`
                    : "You don't have any appointments yet."}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
