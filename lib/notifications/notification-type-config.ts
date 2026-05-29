import {
    Bell,
    CalendarCheck,
    CheckCircle2,
    Clock,
    Info,
    AlertTriangle,
    XCircle,
  } from "lucide-react";
  import { NotificationType, TypeConfig } from "./types";
  
  export const typeConfig: Record<NotificationType, TypeConfig> = {
    appointment_confirmed: {
      icon: CheckCircle2,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      label: "Appointment",
    },
    appointment_cancelled: {
      icon: XCircle,
      color: "text-red-500",
      bg: "bg-red-500/10",
      label: "Cancelled",
    },
    appointment_reminder: {
      icon: Clock,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      label: "Reminder",
    },
    payment_success: {
      icon: CheckCircle2,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      label: "Payment",
    },
    payment_failed: {
      icon: AlertTriangle,
      color: "text-red-500",
      bg: "bg-red-500/10",
      label: "Payment",
    },
    review_request: {
      icon: CalendarCheck,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      label: "Review",
    },
    system: {
      icon: Info,
      color: "text-violet-500",
      bg: "bg-violet-500/10",
      label: "System",
    },
    general: {
      icon: Bell,
      color: "text-slate-500",
      bg: "bg-slate-500/10",
      label: "General",
    },
  };