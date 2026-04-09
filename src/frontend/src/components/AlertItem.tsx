import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AlertTriangle, Bell, Info, ShieldAlert, Trash2 } from "lucide-react";
import type { Alert, AlertSeverity } from "../types";

interface AlertItemProps {
  alert: Alert;
  onToggleRead: (id: string) => void;
  onDelete: (id: string) => void;
}

interface SeverityConfig {
  label: string;
  icon: React.ReactNode;
  badgeClass: string;
  borderClass: string;
  iconClass: string;
}

const SEVERITY_CONFIG: Record<AlertSeverity, SeverityConfig> = {
  critical: {
    label: "Critical",
    icon: <ShieldAlert size={15} />,
    badgeClass: "bg-destructive text-destructive-foreground border-0",
    borderClass: "border-l-destructive",
    iconClass: "text-destructive",
  },
  high: {
    label: "High",
    icon: <AlertTriangle size={15} />,
    badgeClass: "bg-orange-500 text-white border-0",
    borderClass: "border-l-orange-500",
    iconClass: "text-orange-500",
  },
  medium: {
    label: "Warning",
    icon: <AlertTriangle size={15} />,
    badgeClass: "bg-yellow-500 text-yellow-950 border-0",
    borderClass: "border-l-yellow-500",
    iconClass: "text-yellow-500",
  },
  low: {
    label: "Low",
    icon: <Bell size={15} />,
    badgeClass: "bg-muted text-muted-foreground border border-border",
    borderClass: "border-l-muted-foreground",
    iconClass: "text-muted-foreground",
  },
  info: {
    label: "Info",
    icon: <Info size={15} />,
    badgeClass: "bg-blue-500 text-white border-0",
    borderClass: "border-l-blue-500",
    iconClass: "text-blue-500",
  },
};

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AlertItem({ alert, onToggleRead, onDelete }: AlertItemProps) {
  const config = SEVERITY_CONFIG[alert.severity];
  const isRead = alert.dismissed;

  return (
    <div
      data-ocid={`alert-item-${alert.id}`}
      className={cn(
        "group relative flex gap-3 px-4 py-4 border-b border-border last:border-b-0 border-l-[3px] transition-smooth",
        config.borderClass,
        isRead ? "bg-background opacity-70" : "bg-card",
      )}
    >
      {/* Severity icon */}
      <div
        className={cn(
          "mt-0.5 shrink-0 w-7 h-7 rounded-full flex items-center justify-center",
          isRead ? "bg-muted" : "bg-muted/60",
          config.iconClass,
        )}
      >
        {config.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-start gap-2 mb-1">
          <span
            className={cn(
              "text-sm font-semibold leading-snug",
              isRead ? "text-muted-foreground" : "text-foreground",
            )}
          >
            {alert.title}
          </span>
          <Badge
            className={cn(
              "text-[10px] px-2 py-0.5 shrink-0",
              config.badgeClass,
            )}
          >
            {config.label}
          </Badge>
          {!isRead && (
            <span
              className="w-2 h-2 rounded-full bg-accent shrink-0 mt-1"
              aria-label="Unread"
            />
          )}
        </div>

        <p
          className={cn(
            "text-xs leading-relaxed mb-2",
            isRead ? "text-muted-foreground/70" : "text-muted-foreground",
          )}
        >
          {alert.description}
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[11px] text-muted-foreground/60">
            {formatTimestamp(alert.timestamp)}
          </span>
          <span className="text-[11px] text-muted-foreground/50">·</span>
          <span className="text-[11px] text-muted-foreground/60">
            {alert.projectName}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-start gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-smooth">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          data-ocid={`alert-toggle-read-${alert.id}`}
          onClick={() => onToggleRead(alert.id)}
          className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground hover:bg-muted"
          aria-label={isRead ? "Mark as unread" : "Mark as read"}
        >
          {isRead ? "Mark unread" : "Mark read"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          data-ocid={`alert-delete-${alert.id}`}
          onClick={() => onDelete(alert.id)}
          className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          aria-label="Delete alert"
        >
          <Trash2 size={13} />
        </Button>
      </div>
    </div>
  );
}
