import { ElementType } from "react";

export type NotificationType =
  | "appointment_confirmed"
  | "appointment_cancelled"
  | "appointment_reminder"
  | "payment_success"
  | "payment_failed"
  | "review_request"
  | "system"
  | "general";

export interface Notification {
  id: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  type: NotificationType;
  message: string;
  read: boolean;
  readAt: string | null;
  actionUrl: string | null;
}

export interface TypeConfig {
  icon: ElementType;
  color: string;
  bg: string;
  label: string;
}