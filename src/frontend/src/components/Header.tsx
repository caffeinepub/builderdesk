import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, LogOut, Menu, User } from "lucide-react";
import { useAppStore } from "../store/appStore";
import { useAuthStore } from "../store/authStore";

const SECTION_TITLES: Record<string, string> = {
  dashboard: "Dashboard Overview",
  materials: "Materials Inventory",
  expenses: "Expense Management",
  alerts: "Alert Notifications",
};

export function Header() {
  const { activeSection, toggleSidebar, alerts } = useAppStore();
  const { user, logout } = useAuthStore();
  const unreadCount = alerts.filter((a) => !a.dismissed).length;

  const sectionTitle = SECTION_TITLES[activeSection] ?? "Dashboard";

  return (
    <header
      className="flex items-center justify-between px-4 md:px-6 h-14 bg-card border-b border-border shadow-xs flex-shrink-0"
      data-ocid="header"
    >
      {/* Left: Hamburger + Section Title */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-foreground"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
          data-ocid="sidebar-toggle"
        >
          <Menu size={18} />
        </Button>
        <h1 className="font-display font-semibold text-base text-foreground tracking-tight">
          {sectionTitle}
        </h1>
      </div>

      {/* Right: Alerts + User Menu */}
      <div className="flex items-center gap-2">
        {/* Alert Bell */}
        <Button
          variant="ghost"
          size="icon"
          className="relative h-8 w-8 text-muted-foreground hover:text-foreground"
          onClick={() => useAppStore.getState().setActiveSection("alerts")}
          aria-label={`Alerts — ${unreadCount} unread`}
          data-ocid="header-alerts-btn"
        >
          <Bell size={16} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent" />
          )}
        </Button>

        {/* User Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-2 h-8 px-2 text-sm text-muted-foreground hover:text-foreground"
              data-ocid="user-menu-trigger"
            >
              <div className="w-7 h-7 rounded-full bg-primary/20 border border-border flex items-center justify-center">
                <User size={13} className="text-primary" />
              </div>
              <span className="hidden sm:block font-medium text-foreground max-w-[120px] truncate">
                {user?.name ?? "User"}
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <div className="px-3 py-2">
              <p className="font-medium text-sm text-foreground truncate">
                {user?.name}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user?.email}
              </p>
              <Badge variant="secondary" className="mt-1 text-[10px] h-4">
                {user?.role}
              </Badge>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={logout}
              className="text-destructive focus:text-destructive cursor-pointer"
              data-ocid="logout-btn"
            >
              <LogOut size={14} className="mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
