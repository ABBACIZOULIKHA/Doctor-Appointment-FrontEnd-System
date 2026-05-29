"use client";

import { Bell } from "lucide-react";

interface NotificationEmptyStateProps {
  tabValue: string;
}

export function NotificationEmptyState({ tabValue }: NotificationEmptyStateProps) {
  const title =
    tabValue !== "all" ? `No ${tabValue} notifications` : "No notifications";

  const description =
    tabValue === "all"
      ? "You don't have any notifications yet."
      : tabValue === "unread"
      ? "You're all caught up! No unread notifications."
      : "You haven't read any notifications yet.";

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <Bell className="h-16 w-16 text-muted-foreground/30" />
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground max-w-sm">
        {description}
      </p>
    </div>
  );
}