import { Badge } from "@/components/ui/badge";
import { typeConfig } from "@/lib/notifications/notification-type-config";
import { NotificationType } from "@/lib/notifications/types";

interface NotificationTypeBadgeProps {
  type: NotificationType;
}

export function NotificationTypeBadge({ type }: NotificationTypeBadgeProps) {
  const config = typeConfig[type] ?? typeConfig.general;

  return (
    <Badge variant="outline" className="h-5 px-1.5 text-[10px] font-normal">
      {config.label}
    </Badge>
  );
}