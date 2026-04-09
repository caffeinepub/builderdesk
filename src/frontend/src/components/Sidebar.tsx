import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Bell,
  HardHat,
  LayoutDashboard,
  Package,
  Receipt,
  X,
} from "lucide-react";
import { useAppStore } from "../store/appStore";
import type { NavSection } from "../types";

interface NavItem {
  id: NavSection;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

interface SidebarProps {
  onNavigate?: () => void;
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const { activeSection, setActiveSection, alerts, setSidebarOpen } =
    useAppStore();
  const unreadCount = alerts.filter((a) => !a.dismissed).length;

  const navItems: NavItem[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard size={18} />,
    },
    { id: "materials", label: "Materials", icon: <Package size={18} /> },
    { id: "expenses", label: "Expenses", icon: <Receipt size={18} /> },
    {
      id: "alerts",
      label: "Alerts",
      icon: <Bell size={18} />,
      badge: unreadCount,
    },
  ];

  const handleNav = (id: NavSection) => {
    setActiveSection(id);
    onNavigate?.();
  };

  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-card border-r border-border transition-smooth",
        "w-64 min-w-[16rem]",
      )}
      data-ocid="sidebar"
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md bg-accent flex items-center justify-center">
            <HardHat size={16} className="text-accent-foreground" />
          </div>
          <span className="font-display font-bold text-lg text-foreground tracking-tight">
            BuilderDesk
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden h-7 w-7"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        >
          <X size={16} />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Main navigation">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              type="button"
              key={item.id}
              onClick={() => handleNav(item.id)}
              data-ocid={`nav-${item.id}`}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium transition-smooth",
                isActive
                  ? "bg-accent/15 text-accent border border-accent/30"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground border border-transparent",
              )}
            >
              <span className="flex items-center gap-3">
                <span className={isActive ? "text-accent" : ""}>
                  {item.icon}
                </span>
                {item.label}
              </span>
              {item.badge !== undefined && item.badge > 0 && (
                <Badge
                  className="bg-accent text-accent-foreground text-[10px] min-w-[1.25rem] h-5 flex items-center justify-center px-1.5 border-0"
                  data-ocid="alert-badge"
                >
                  {item.badge}
                </Badge>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-border">
        <p className="text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} BuilderDesk
        </p>
        <p className="text-[11px] text-muted-foreground/60 mt-0.5">
          Construction Management Suite
        </p>
      </div>
    </aside>
  );
}
