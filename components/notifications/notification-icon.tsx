import { cn } from "@/lib/utils";
import { typeConfig } from "@/lib/notifications/notification-type-config";
import { NotificationType } from "@/lib/notifications/types";

interface NotificationIconProps {
  type: NotificationType;
  className?: string;
}

export function NotificationIcon({ type, className }: NotificationIconProps) {
  const config = typeConfig[type] ?? typeConfig.general;
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
        config.bg,
        className
      )}
    >
      <Icon className={cn("h-5 w-5", config.color)} />
    </div>
  );
}