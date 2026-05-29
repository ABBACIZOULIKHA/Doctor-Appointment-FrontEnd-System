"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Notification } from "@/lib/notifications/types";
import { NotificationList } from "./notification-list";
import { NotificationEmptyState } from "./notification-empty-state";

const tabs = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "read", label: "Read" },
] as const;

interface NotificationTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  notifications: Notification[];
  filteredNotifications: Notification[];
  counts: Record<string, number>;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
  processingIds: Set<string>;
}

export function NotificationTabs({
  activeTab,
  onTabChange,
  filteredNotifications,
  counts,
  onMarkAsRead,
  onDelete,
  processingIds,
}: NotificationTabsProps) {
  return (
    <Tabs value={activeTab} onValueChange={onTabChange}>
      <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value} className="gap-2">
            {tab.label}
            <Badge
              variant={
                tab.value === "unread" && (counts[tab.value] ?? 0) > 0
                  ? "destructive"
                  : "secondary"
              }
              className="h-5 min-w-[1.25rem] px-1 text-xs"
            >
              {(counts[tab.value] as number) || 0}
            </Badge>
          </TabsTrigger>
        ))}
      </TabsList>

      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value} className="mt-6">
          {filteredNotifications.length > 0 ? (
            <NotificationList
              notifications={filteredNotifications}
              onMarkAsRead={onMarkAsRead}
              onDelete={onDelete}
              processingIds={processingIds}
            />
          ) : (
            <NotificationEmptyState tabValue={tab.value} />
          )}
        </TabsContent>
      ))}
    </Tabs>
  );
}