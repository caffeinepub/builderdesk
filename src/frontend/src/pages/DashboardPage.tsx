import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  ArrowUpRight,
  Bell,
  CheckCircle,
  Clock,
  DollarSign,
  Package,
  ReceiptText,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { EXPENSE_CATEGORIES, PROJECTS, dummyStats } from "../data/dummy";
import { useAppStore } from "../store/appStore";
import type { AlertSeverity, ExpenseCategory, MaterialStatus } from "../types";

// ─── Helpers ───────────────────────────────────────────────────────────────

function statusBadge(status: MaterialStatus) {
  const styles: Record<MaterialStatus, string> = {
    "In Stock": "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
    "Low Stock": "bg-yellow-500/15 text-yellow-400 border-yellow-500/25",
    "Out of Stock": "bg-destructive/15 text-destructive border-destructive/25",
  };
  return (
    <span
      className={cn(
        "px-2 py-0.5 rounded text-xs font-medium border",
        styles[status],
      )}
    >
      {status}
    </span>
  );
}

function alertSeverityBadge(severity: AlertSeverity) {
  const cfg: Record<AlertSeverity, { label: string; cls: string }> = {
    critical: {
      label: "Critical",
      cls: "bg-destructive/15 text-destructive border-destructive/30",
    },
    high: {
      label: "High",
      cls: "bg-orange-500/15 text-orange-400 border-orange-500/30",
    },
    medium: {
      label: "Medium",
      cls: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    },
    low: { label: "Low", cls: "bg-primary/15 text-primary border-primary/30" },
    info: {
      label: "Info",
      cls: "bg-muted text-muted-foreground border-border",
    },
  };
  const { label, cls } = cfg[severity];
  return (
    <span
      className={cn("px-2 py-0.5 rounded text-xs font-semibold border", cls)}
    >
      {label}
    </span>
  );
}

function formatCurrency(n: number) {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

// ─── Stat Card ─────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  sub,
  icon,
  accent,
}: {
  label: string;
  value: string;
  sub: string;
  icon: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "card-elevated p-5 flex items-start justify-between gap-4",
        accent && "border-accent/30",
      )}
    >
      <div>
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          {label}
        </p>
        <p
          className={cn(
            "font-display font-bold text-2xl mt-1",
            accent ? "text-accent" : "text-foreground",
          )}
        >
          {value}
        </p>
        <p className="text-xs text-muted-foreground mt-1">{sub}</p>
      </div>
      <div
        className={cn(
          "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
          accent
            ? "bg-accent/15 text-accent"
            : "bg-muted text-muted-foreground",
        )}
      >
        {icon}
      </div>
    </div>
  );
}

// ─── Add Material Form ──────────────────────────────────────────────────────

function AddMaterialForm() {
  const { addMaterial } = useAppStore();
  const [form, setForm] = useState({
    name: "",
    quantity: "",
    unit: "units",
    supplier: "",
    unitCost: "",
  });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.quantity) return;
    const qty = Number.parseInt(form.quantity, 10);
    addMaterial({
      name: form.name,
      quantity: qty,
      unit: form.unit || "units",
      supplier: form.supplier,
      unitCost: Number.parseFloat(form.unitCost) || 0,
      unitPrice: Number.parseFloat(form.unitCost) || 0,
      category: "Other",
      project: "General",
      status: qty > 100 ? "In Stock" : qty > 20 ? "Low Stock" : "Out of Stock",
    });
    setForm({
      name: "",
      quantity: "",
      unit: "units",
      supplier: "",
      unitCost: "",
    });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const field = (
    label: string,
    key: keyof typeof form,
    props?: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
        {label}
      </Label>
      <Input
        value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        className="bg-background border-border"
        {...props}
      />
    </div>
  );

  return (
    <div className="card-elevated p-5">
      <div className="flex items-center gap-2 mb-4">
        <Package size={16} className="text-accent" />
        <h2 className="font-display font-semibold text-sm text-foreground">
          Add Material
        </h2>
      </div>
      <form
        onSubmit={handleSubmit}
        className="space-y-3"
        data-ocid="add-material-form"
      >
        {field("Item Name", "name", {
          placeholder: "e.g. Steel Rebar #5",
          required: true,
        })}
        <div className="grid grid-cols-2 gap-3">
          {field("Quantity", "quantity", {
            type: "number",
            min: "0",
            placeholder: "0",
            required: true,
          })}
          {field("Unit", "unit", { placeholder: "e.g. bags, pieces" })}
        </div>
        {field("Supplier", "supplier", { placeholder: "Supplier name" })}
        {field("Unit Cost ($)", "unitCost", {
          type: "number",
          min: "0",
          step: "0.01",
          placeholder: "0.00",
        })}
        <Button
          type="submit"
          className="w-full btn-primary mt-1"
          data-ocid="add-material-submit"
        >
          Add to Inventory
        </Button>
        {success && (
          <div className="flex items-center gap-2 text-emerald-400 text-sm mt-1">
            <CheckCircle size={14} /> Material added successfully
          </div>
        )}
      </form>
    </div>
  );
}

// ─── Add Expense Form ────────────────────────────────────────────────────────

function AddExpenseForm() {
  const { addExpense } = useAppStore();
  const [form, setForm] = useState({
    projectName: PROJECTS[0],
    category: "Materials" as ExpenseCategory,
    description: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.description || !form.amount) return;
    addExpense({
      ...form,
      amount: Number.parseFloat(form.amount),
      submittedBy: "Marcus Reid",
    });
    setForm((f) => ({ ...f, description: "", amount: "" }));
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="card-elevated p-5">
      <div className="flex items-center gap-2 mb-4">
        <ReceiptText size={16} className="text-accent" />
        <h2 className="font-display font-semibold text-sm text-foreground">
          Add Expense
        </h2>
      </div>
      <form
        onSubmit={handleSubmit}
        className="space-y-3"
        data-ocid="add-expense-form"
      >
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Project
          </Label>
          <select
            value={form.projectName}
            onChange={(e) =>
              setForm((f) => ({ ...f, projectName: e.target.value }))
            }
            className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm text-foreground"
            data-ocid="expense-project-select"
          >
            {PROJECTS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Category
          </Label>
          <select
            value={form.category}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                category: e.target.value as ExpenseCategory,
              }))
            }
            className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm text-foreground"
            data-ocid="expense-category-select"
          >
            {EXPENSE_CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Description
          </Label>
          <Input
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
            placeholder="Brief description"
            className="bg-background"
            required
            data-ocid="expense-description"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Amount ($)
            </Label>
            <Input
              type="number"
              min="0"
              step="0.01"
              value={form.amount}
              onChange={(e) =>
                setForm((f) => ({ ...f, amount: e.target.value }))
              }
              placeholder="0.00"
              className="bg-background"
              required
              data-ocid="expense-amount"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Date
            </Label>
            <Input
              type="date"
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              className="bg-background"
              data-ocid="expense-date"
            />
          </div>
        </div>
        <Button
          type="submit"
          className="w-full btn-primary mt-1"
          data-ocid="add-expense-submit"
        >
          Submit Expense
        </Button>
        {success && (
          <div className="flex items-center gap-2 text-emerald-400 text-sm mt-1">
            <CheckCircle size={14} /> Expense submitted successfully
          </div>
        )}
      </form>
    </div>
  );
}

// ─── Main Dashboard ─────────────────────────────────────────────────────────

export function DashboardPage() {
  const { materials, expenses, alerts, dismissAlert, setActiveSection } =
    useAppStore();
  const activeAlerts = alerts.filter((a) => !a.dismissed);

  const stats = dummyStats;

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Monthly Expenses"
          value={formatCurrency(stats.totalExpensesThisMonth)}
          sub="This billing cycle"
          icon={<DollarSign size={18} />}
          accent
        />
        <StatCard
          label="Pending Approvals"
          value={String(expenses.filter((e) => !e.approved).length)}
          sub="Awaiting review"
          icon={<Clock size={18} />}
        />
        <StatCard
          label="Low Stock Items"
          value={String(
            materials.filter((m) => m.status !== "In Stock").length,
          )}
          sub="Need reordering"
          icon={<Package size={18} />}
        />
        <StatCard
          label="Active Alerts"
          value={String(activeAlerts.length)}
          sub="Unresolved issues"
          icon={<Bell size={18} />}
        />
      </div>

      {/* ── Middle Row: Materials Table + Forms ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Materials Table */}
        <div className="xl:col-span-2 card-elevated overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
            <div className="flex items-center gap-2">
              <Package size={15} className="text-accent" />
              <h2 className="font-display font-semibold text-sm text-foreground">
                Materials Inventory
              </h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground hover:text-foreground h-7"
              onClick={() => setActiveSection("materials")}
              data-ocid="view-all-materials"
            >
              View All <ArrowUpRight size={12} className="ml-1" />
            </Button>
          </div>
          <div className="overflow-x-auto" data-ocid="materials-table">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-5 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Item
                  </th>
                  <th className="text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Qty
                  </th>
                  <th className="text-center px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">
                    Updated
                  </th>
                </tr>
              </thead>
              <tbody>
                {materials.slice(0, 8).map((m, i) => (
                  <tr
                    key={m.id}
                    className={cn(
                      "border-b border-border/60 hover:bg-muted/20 transition-colors",
                      i % 2 === 1 && "bg-muted/10",
                    )}
                    data-ocid={`material-row-${m.id}`}
                  >
                    <td className="px-5 py-3 font-medium text-foreground">
                      {m.name}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-sm text-muted-foreground">
                      {m.quantity.toLocaleString()} {m.unit}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {statusBadge(m.status)}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                      {m.lastUpdated}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Forms column */}
        <div className="space-y-4">
          <AddMaterialForm />
          <AddExpenseForm />
        </div>
      </div>

      {/* ── Bottom Row: Recent Expenses + Alerts ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Expenses */}
        <div className="card-elevated overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
            <div className="flex items-center gap-2">
              <ReceiptText size={15} className="text-accent" />
              <h2 className="font-display font-semibold text-sm text-foreground">
                Recent Expenses
              </h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground hover:text-foreground h-7"
              onClick={() => setActiveSection("expenses")}
              data-ocid="view-all-expenses"
            >
              View All <ArrowUpRight size={12} className="ml-1" />
            </Button>
          </div>
          <div className="divide-y divide-border/60" data-ocid="expenses-list">
            {expenses.slice(0, 5).map((exp) => (
              <div
                key={exp.id}
                className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-muted/20 transition-colors"
                data-ocid={`expense-row-${exp.id}`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {exp.description}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">
                    {exp.projectName} · {exp.category}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-semibold font-mono text-foreground">
                    {formatCurrency(exp.amount)}
                  </p>
                  <span
                    className={cn(
                      "text-[10px] font-medium",
                      exp.approved ? "text-emerald-400" : "text-yellow-400",
                    )}
                  >
                    {exp.approved ? "Approved" : "Pending"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="card-elevated overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
            <div className="flex items-center gap-2">
              <Bell size={15} className="text-accent" />
              <h2 className="font-display font-semibold text-sm text-foreground">
                Alert Notifications
              </h2>
              {activeAlerts.length > 0 && (
                <Badge className="bg-accent text-accent-foreground text-[10px] h-4 px-1.5 border-0">
                  {activeAlerts.length}
                </Badge>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground hover:text-foreground h-7"
              onClick={() => setActiveSection("alerts")}
              data-ocid="view-all-alerts"
            >
              View All <ArrowUpRight size={12} className="ml-1" />
            </Button>
          </div>
          <div
            className="divide-y divide-border/60 max-h-72 overflow-y-auto"
            data-ocid="alerts-list"
          >
            {activeAlerts.slice(0, 5).map((alert) => (
              <div
                key={alert.id}
                className="px-5 py-3 flex items-start justify-between gap-3 hover:bg-muted/20 transition-colors"
                data-ocid={`alert-row-${alert.id}`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <AlertTriangle
                    size={14}
                    className={cn(
                      "mt-0.5 flex-shrink-0",
                      alert.severity === "critical" || alert.severity === "high"
                        ? "text-destructive"
                        : "text-yellow-400",
                    )}
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      {alertSeverityBadge(alert.severity)}
                    </div>
                    <p className="text-xs text-foreground font-medium truncate">
                      {alert.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                      {alert.projectName}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-[10px] h-6 px-2 text-muted-foreground hover:text-foreground flex-shrink-0"
                  onClick={() => dismissAlert(alert.id)}
                  data-ocid={`dismiss-alert-${alert.id}`}
                >
                  Dismiss
                </Button>
              </div>
            ))}
            {activeAlerts.length === 0 && (
              <div className="px-5 py-8 text-center" data-ocid="alerts-empty">
                <CheckCircle
                  size={28}
                  className="mx-auto mb-2 text-emerald-400"
                />
                <p className="text-sm font-medium text-foreground">
                  All clear!
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  No active alerts at this time
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Budget Progress ── */}
      <div className="card-elevated p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={15} className="text-accent" />
          <h2 className="font-display font-semibold text-sm text-foreground">
            Overall Budget Utilization
          </h2>
        </div>
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted-foreground">
            Used:{" "}
            <span className="text-foreground font-semibold">
              {formatCurrency(stats.budgetUsed)}
            </span>
          </span>
          <span className="text-muted-foreground">
            Total:{" "}
            <span className="text-foreground font-semibold">
              {formatCurrency(stats.totalBudget)}
            </span>
          </span>
        </div>
        <div className="h-2.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-accent rounded-full transition-smooth"
            style={{
              width: `${Math.min((stats.budgetUsed / stats.totalBudget) * 100, 100).toFixed(1)}%`,
            }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {((stats.budgetUsed / stats.totalBudget) * 100).toFixed(1)}% utilized
          across {stats.activeProjects} active projects
        </p>
      </div>
    </div>
  );
}
