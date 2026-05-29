"use client";

import { Calendar, Clock, MapPin, MoreVertical } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";

// Matches the shape embedded in GET /appointments/my response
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

interface AppointmentPatient {
  userId: string;
  name: string;
  avatarUrl?: string | null;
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
}

interface AppointmentCardProps {
  appointment: Appointment;
  doctor?: AppointmentDoctor;
  patient?: AppointmentPatient;
  variant?: "patient" | "doctor";
  showActions?: boolean;
}

const statusConfig: Record<string, { label: string; className: string }> = {
  pending: {
    label: "Pending",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  confirmed: {
    label: "Confirmed",
    className: "bg-primary/10 text-primary border-primary/20",
  },
  in_progress: {
    label: "In Progress",
    className: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  },
  completed: {
    label: "Completed",
    className: "bg-success/10 text-success border-success/20",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
  "no-show": {
    label: "No Show",
    className: "bg-muted text-muted-foreground border-muted",
  },
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTime(timeStr: string) {
  // timeStr is "HH:mm:ss"
  const [h, m] = timeStr.split(":");
  const date = new Date();
  date.setHours(Number(h), Number(m));
  return date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function AppointmentCard({
  appointment,
  doctor,
  patient,
  variant = "patient",
  showActions = true,
}: AppointmentCardProps) {
  const statusInfo = statusConfig[appointment.status] ?? {
    label: appointment.status,
    className: "bg-muted text-muted-foreground border-muted",
  };

  const person = variant === "patient" ? doctor : patient;
  const avatarSrc = variant === "patient" ? doctor?.avatarUrl : patient?.avatarUrl;
  const personName = person?.name ?? "";

  if (!person) return null;

  return (
    <Card className="group transition-all hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12 border-2 border-background shadow-sm">
            <AvatarImage src={avatarSrc ?? undefined} alt={personName} />
            <AvatarFallback>{getInitials(personName)}</AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Link
                  href={
                    variant === "patient" && doctor
                      ? `/patient/doctors/${doctor.userId}`
                      : "#"
                  }
                  className="font-semibold hover:text-primary transition-colors"
                >
                  {personName}
                </Link>
                {variant === "patient" && doctor && (
                  <p className="text-sm text-muted-foreground">
                    {doctor.specialization}
                  </p>
                )}
              </div>
              <Badge
                variant="outline"
                className={cn("shrink-0", statusInfo.className)}
              >
                {statusInfo.label}
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                <span>{formatDate(appointment.date)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>
                  {formatTime(appointment.startTime)} –{" "}
                  {formatTime(appointment.endTime)}
                </span>
              </div>
              {variant === "patient" && doctor?.wilaya && (
                <div className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="truncate max-w-[200px]">{doctor.wilaya}</span>
                </div>
              )}
            </div>

            {appointment.reason && (
              <p className="text-sm text-muted-foreground line-clamp-1">
                <span className="font-medium">Reason:</span> {appointment.reason}
              </p>
            )}

            {appointment.cancellationReason && (
              <p className="text-sm text-destructive line-clamp-1">
                <span className="font-medium">Cancelled:</span>{" "}
                {appointment.cancellationReason}
              </p>
            )}
          </div>

          {showActions && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreVertical className="h-4 w-4" />
                  <span className="sr-only">Actions</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>View Details</DropdownMenuItem>
                {appointment.status === "pending" && (
                  <>
                    <DropdownMenuItem>Confirm</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      Cancel
                    </DropdownMenuItem>
                  </>
                )}
                {appointment.status === "confirmed" && (
                  <DropdownMenuItem className="text-destructive">
                    Cancel
                  </DropdownMenuItem>
                )}
                {appointment.status === "completed" && (
                  <DropdownMenuItem>Leave Review</DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </CardContent>
    </Card>
  );
}