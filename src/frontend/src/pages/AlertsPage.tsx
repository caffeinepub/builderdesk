import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Bell, BellOff, CheckCheck, ShieldAlert } from "lucide-react";
import { useMemo, useState } from "react";
import { AlertItem } from "../components/AlertItem";
import { useAppStore } from "../store/appStore";
import type { AlertSeverity } from "../types";

type FilterKey = "all" | "unread" | "critical" | "warning" | "info";

interface FilterOption {
  key: FilterKey;
  label: string;
}

const FILTERS: FilterOption[] = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "critical", label: "Critical" },
  { key: "warning", label: "Warning" },
  { key: "info", label: "Info" },
];

// Maps filter key → set of severities it matches
const FILTER_SEVERITIES: Partial<Record<FilterKey, AlertSeverity[]>> = {
  critical: ["critical"],
  warning: ["high", "medium"],
  info: ["low", "info"],
};

// Priority order for sorting
const SEVERITY_ORDER: Record<AlertSeverity, number> = {
  critical: 0,
  high: 1,
  medium: 2,
  low: 3,
  info: 4,
};

export function AlertsPage() {
  const { alerts, toggleAlertRead, deleteAlert } = useAppStore();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const unreadCount = alerts.filter((a) => !a.dismissed).length;

  const filtered = useMemo(() => {
    let list = [...alerts];

    if (activeFilter === "unread") {
      list = list.filter((a) => !a.dismissed);
    } else if (activeFilter !== "all") {
      const severities = FILTER_SEVERITIES[activeFilter] ?? [];
      list = list.filter((a) => severities.includes(a.severity));
    }

    // Sort: priority first, then newest timestamp
    list.sort((a, b) => {
      const diff = SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity];
      if (diff !== 0) return diff;
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });

    return list;
  }, [alerts, activeFilter]);

  const filterCounts = useMemo(() => {
    const counts: Record<FilterKey, number> = {
      all: alerts.length,
      unread: alerts.filter((a) => !a.dismissed).length,
      critical: alerts.filter((a) => a.severity === "critical").length,
      warning: alerts.filter((a) => ["high", "medium"].includes(a.severity))
        .length,
      info: alerts.filter((a) => ["low", "info"].includes(a.severity)).length,
    };
    return counts;
  }, [alerts]);

  return (
    <div
      className="flex flex-col h-full min-h-0 bg-background"
      data-ocid="alerts-page"
    >
      {/* Page header */}
      <div className="px-6 py-5 border-b border-border bg-card">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center">
              <Bell size={18} className="text-accent" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl text-foreground">
                Alerts
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                System notifications and project warnings
              </p>
            </div>
            {unreadCount > 0 && (
              <Badge
                className="bg-accent text-accent-foreground border-0 text-xs"
                data-ocid="alerts-unread-count"
              >
                {unreadCount} unread
              </Badge>
            )}
          </div>

          {unreadCount > 0 && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              data-ocid="alerts-mark-all-read"
              onClick={() => {
                for (const a of alerts.filter((a) => !a.dismissed)) {
                  toggleAlertRead(a.id);
                }
              }}
              className="gap-1.5 text-xs h-8"
            >
              <CheckCheck size={13} />
              Mark all read
            </Button>
          )}
        </div>

        {/* Filter tabs */}
        <div
          className="flex items-center gap-1 mt-4 overflow-x-auto pb-0.5"
          data-ocid="alerts-filter"
        >
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              data-ocid={`filter-${f.key}`}
              onClick={() => setActiveFilter(f.key)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-smooth",
                activeFilter === f.key
                  ? "bg-accent/15 text-accent border border-accent/30"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground border border-transparent",
              )}
            >
              {f.label}
              <span
                className={cn(
                  "inline-flex items-center justify-center rounded-full text-[10px] min-w-[1.1rem] h-[1.1rem] px-1",
                  activeFilter === f.key
                    ? "bg-accent/20 text-accent"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {filterCounts[f.key]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Alert list */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <EmptyState activeFilter={activeFilter} />
        ) : (
          <div className="divide-y-0" data-ocid="alerts-list">
            {filtered.map((alert) => (
              <AlertItem
                key={alert.id}
                alert={alert}
                onToggleRead={toggleAlertRead}
                onDelete={deleteAlert}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer summary */}
      {filtered.length > 0 && (
        <div className="px-6 py-3 border-t border-border bg-muted/40 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-foreground">
              {filtered.length}
            </span>{" "}
            {filtered.length === 1 ? "alert" : "alerts"}
            {activeFilter !== "all" && (
              <span>
                {" "}
                for{" "}
                <span className="font-medium text-foreground capitalize">
                  {activeFilter}
                </span>
              </span>
            )}
          </p>
          {activeFilter !== "all" && (
            <button
              type="button"
              data-ocid="alerts-clear-filter"
              onClick={() => setActiveFilter("all")}
              className="text-xs text-accent hover:underline"
            >
              Clear filter
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function EmptyState({ activeFilter }: { activeFilter: FilterKey }) {
  const isUnread = activeFilter === "unread";
  return (
    <div
      className="flex flex-col items-center justify-center py-20 px-6 text-center"
      data-ocid="alerts-empty-state"
    >
      <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
        {isUnread ? (
          <BellOff size={22} className="text-muted-foreground" />
        ) : (
          <ShieldAlert size={22} className="text-muted-foreground" />
        )}
      </div>
      <h3 className="font-display font-semibold text-base text-foreground mb-1">
        {isUnread ? "All caught up!" : "No alerts found"}
      </h3>
      <p className="text-sm text-muted-foreground max-w-xs">
        {isUnread
          ? "You have no unread alerts. Stay on top of your projects."
          : `No alerts match the "${activeFilter}" filter. Try switching to "All".`}
      </p>
    </div>
  );
}
