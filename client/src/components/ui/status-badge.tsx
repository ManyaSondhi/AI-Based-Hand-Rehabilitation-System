import { CheckCircle, Clock, XCircle, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { SessionStatus } from "@shared/schema";

interface StatusBadgeProps {
  status: SessionStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = {
    completed: {
      icon: CheckCircle,
      label: "Completed",
      variant: "default" as const,
      className: "bg-primary text-primary-foreground",
    },
    "in-progress": {
      icon: PlayCircle,
      label: "In Progress",
      variant: "default" as const,
      className: "bg-chart-2 text-primary-foreground",
    },
    scheduled: {
      icon: Clock,
      label: "Scheduled",
      variant: "secondary" as const,
      className: "",
    },
    missed: {
      icon: XCircle,
      label: "Missed",
      variant: "destructive" as const,
      className: "",
    },
  };

  const { icon: Icon, label, variant, className: statusClassName } = config[status];

  return (
    <Badge
      variant={variant}
      className={`gap-1 ${statusClassName} ${className}`}
      data-testid={`badge-status-${status}`}
    >
      <Icon className="h-3 w-3" />
      {label}
    </Badge>
  );
}
