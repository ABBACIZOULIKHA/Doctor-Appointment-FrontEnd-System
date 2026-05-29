"use client";

import { Button } from "@/components/ui/button";
import { CheckCheck, ExternalLink, Trash2, Loader2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Notification } from "@/lib/notifications/types";
import { NotificationIcon } from "./notification-icon";
import { NotificationTime } from "./notification-time";
import { NotificationTypeBadge } from "./notification-type-badge";

interface NotificationCardProps {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
  isProcessing: boolean;
}

export function NotificationCard({
  notification,
  onMarkAsRead,
  onDelete,
  isProcessing,
}: NotificationCardProps) {
  return (
    <div
      className={cn(
        "group relative flex items-start gap-4 rounded-lg border p-4 transition-all",
        notification.read
          ? "border-border bg-card"
          : "border-primary/20 bg-primary/5"
      )}
    >
      <NotificationIcon type={notification.type} />

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p
              className={cn(
                "text-sm leading-relaxed",
                notification.read
                  ? "text-muted-foreground"
                  : "text-foreground font-medium"
              )}
            >
              {notification.message}
            </p>
            <div className="mt-1 flex items-center gap-2">
              <NotificationTime
                createdAt={notification.createdAt}
                className="text-xs text-muted-foreground"
              />
              <span className="text-xs text-muted-foreground">·</span>
              <NotificationTypeBadge type={notification.type} />
              {!notification.read && (
                <span className="h-2 w-2 rounded-full bg-primary" />
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
            {!notification.read && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => onMarkAsRead(notification.id)}
                disabled={isProcessing}
                title="Mark as read"
              >
                <CheckCheck className="h-4 w-4" />
              </Button>
            )}
            {notification.actionUrl && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                asChild
                title="Open"
              >
                <Link href={notification.actionUrl}>
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={() => onDelete(notification.id)}
              disabled={isProcessing}
              title="Delete"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {isProcessing && (
        <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-background/50 backdrop-blur-sm">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </div>
      )}
    </div>
  );
}