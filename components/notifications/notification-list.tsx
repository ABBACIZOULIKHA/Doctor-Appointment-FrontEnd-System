"use client";

import { Notification } from "@/lib/notifications/types";
import { NotificationCard } from "./notification-card";

interface NotificationListProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
  processingIds: Set<string>;
}

export function NotificationList({
  notifications,
  onMarkAsRead,
  onDelete,
  processingIds,
}: NotificationListProps) {
  return (
    <div className="space-y-2">
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          notification={notification}
          onMarkAsRead={onMarkAsRead}
          onDelete={onDelete}
          isProcessing={processingIds.has(notification.id)}
        />
      ))}
    </div>
  );
}