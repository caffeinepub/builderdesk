import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart2,
  CalendarDays,
  CheckCircle2,
  Clock,
  DollarSign,
  Filter,
  ReceiptText,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { ExpenseChart } from "../components/ExpenseChart";
import { ExpenseForm } from "../components/ExpenseForm";
import { EXPENSE_CATEGORIES } from "../data/dummy";
import { useAppStore } from "../store/appStore";
import type { ExpenseCategory } from "../types";

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const CATEGORY_COLORS: Record<string, string> = {
  Materials: "bg-accent/20 text-accent border-accent/30",
  Labor: "bg-primary/20 text-primary border-primary/30",
  Equipment: "bg-chart-3/20 text-chart-3 border-chart-3/30",
  Subcontractor: "bg-chart-5/20 text-chart-5 border-chart-5/30",
  Overhead: "bg-muted text-muted-foreground border-border",
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function ExpensesPage() {
  const expenses = useAppStore((s) => s.expenses);
  const [monthFilter, setMonthFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const currentMonth = new Date().getMonth(); // 0-indexed
  const currentYear = new Date().getFullYear();

  // Filtered expenses
  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      const d = new Date(e.date);
      if (monthFilter !== "all") {
        const [y, m] = monthFilter.split("-").map(Number);
        if (d.getFullYear() !== y || d.getMonth() + 1 !== m) return false;
      }
      if (categoryFilter !== "all" && e.category !== categoryFilter)
        return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (
          !e.description.toLowerCase().includes(q) &&
          !e.projectName.toLowerCase().includes(q) &&
          !e.submittedBy.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
  }, [expenses, monthFilter, categoryFilter, searchQuery]);

  // Summary stats
  const totalAll = useMemo(
    () => expenses.reduce((s, e) => s + e.amount, 0),
    [expenses],
  );
  const thisMonthExpenses = useMemo(
    () =>
      expenses.filter((e) => {
        const d = new Date(e.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      }),
    [expenses, currentMonth, currentYear],
  );
  const thisMonthTotal = useMemo(
    () => thisMonthExpenses.reduce((s, e) => s + e.amount, 0),
    [thisMonthExpenses],
  );

  // Build month options from available expense dates
  const monthOptions = useMemo(() => {
    const seen = new Set<string>();
    for (const e of expenses) {
      const d = new Date(e.date);
      seen.add(`${d.getFullYear()}-${d.getMonth() + 1}`);
    }
    return Array.from(seen)
      .sort()
      .reverse()
      .map((key) => {
        const [y, m] = key.split("-").map(Number);
        return { value: key, label: `${MONTHS[m - 1]} ${y}` };
      });
  }, [expenses]);

  function clearFilters() {
    setMonthFilter("all");
    setCategoryFilter("all");
    setSearchQuery("");
  }

  const hasFilters =
    monthFilter !== "all" || categoryFilter !== "all" || searchQuery !== "";

  return (
    <div className="space-y-6 p-6" data-ocid="expenses-page">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-accent/15">
          <ReceiptText className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h1 className="text-xl font-bold font-display text-foreground">
            Expenses
          </h1>
          <p className="text-sm text-muted-foreground">
            Track and manage project expenditures
          </p>
        </div>
      </div>

      {/* Summary cards */}
      <div
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        data-ocid="expense-summary"
      >
        <div className="card-elevated p-4 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-accent/10 flex-shrink-0">
            <DollarSign className="w-4 h-4 text-accent" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Total All Time
            </p>
            <p className="text-2xl font-bold font-display text-foreground truncate">
              {formatCurrency(totalAll)}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {expenses.length} expenses
            </p>
          </div>
        </div>

        <div className="card-elevated p-4 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
            <CalendarDays className="w-4 h-4 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              This Month
            </p>
            <p className="text-2xl font-bold font-display text-foreground truncate">
              {formatCurrency(thisMonthTotal)}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {thisMonthExpenses.length} expenses in {MONTHS[currentMonth]}
            </p>
          </div>
        </div>

        <div className="card-elevated p-4 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-chart-3/10 flex-shrink-0">
            <BarChart2 className="w-4 h-4 text-chart-3" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Avg per Expense
            </p>
            <p className="text-2xl font-bold font-display text-foreground truncate">
              {formatCurrency(expenses.length ? totalAll / expenses.length : 0)}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Across all categories
            </p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <ExpenseChart expenses={filtered.length ? filtered : expenses} />

      {/* Main content: form + table */}
      <div className="grid grid-cols-1 xl:grid-cols-[360px_1fr] gap-6 items-start">
        {/* Form */}
        <ExpenseForm />

        {/* Table panel */}
        <div className="card-elevated overflow-hidden">
          {/* Table header + filters */}
          <div className="p-4 border-b border-border space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="font-semibold font-display text-sm text-foreground flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                View Expenses
                {filtered.length !== expenses.length && (
                  <Badge variant="secondary" className="ml-1 text-xs">
                    {filtered.length} / {expenses.length}
                  </Badge>
                )}
              </h2>
              {hasFilters && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  data-ocid="expense-clear-filters"
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  <X className="w-3.5 h-3.5 mr-1" />
                  Clear filters
                </Button>
              )}
            </div>

            {/* Filters row */}
            <div className="flex flex-wrap gap-2">
              <Input
                placeholder="Search description, project…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-ocid="expense-search"
                className="h-8 text-sm bg-background border-input max-w-[220px]"
              />

              <Select value={monthFilter} onValueChange={setMonthFilter}>
                <SelectTrigger
                  data-ocid="expense-filter-month"
                  className="h-8 text-sm bg-background border-input w-[160px]"
                >
                  <SelectValue placeholder="All months" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All months</SelectItem>
                  {monthOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger
                  data-ocid="expense-filter-category"
                  className="h-8 text-sm bg-background border-input w-[160px]"
                >
                  <SelectValue placeholder="All categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>
                  {EXPENSE_CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Table */}
          {filtered.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16 gap-3 text-center"
              data-ocid="expense-empty-state"
            >
              <ReceiptText className="w-10 h-10 text-muted-foreground/40" />
              <p className="text-sm font-medium text-muted-foreground">
                No expenses match your filters
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="text-xs"
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table data-ocid="expense-table">
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-xs text-muted-foreground font-medium uppercase tracking-wide py-3">
                      Description
                    </TableHead>
                    <TableHead className="text-xs text-muted-foreground font-medium uppercase tracking-wide py-3">
                      Category
                    </TableHead>
                    <TableHead className="text-xs text-muted-foreground font-medium uppercase tracking-wide py-3 text-right">
                      Amount
                    </TableHead>
                    <TableHead className="text-xs text-muted-foreground font-medium uppercase tracking-wide py-3">
                      Date
                    </TableHead>
                    <TableHead className="text-xs text-muted-foreground font-medium uppercase tracking-wide py-3">
                      Project
                    </TableHead>
                    <TableHead className="text-xs text-muted-foreground font-medium uppercase tracking-wide py-3">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((expense) => (
                    <TableRow
                      key={expense.id}
                      data-ocid={`expense-row-${expense.id}`}
                      className="border-border hover:bg-muted/30 transition-smooth"
                    >
                      <TableCell className="py-3 max-w-[200px]">
                        <p className="text-sm font-medium text-foreground truncate">
                          {expense.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {expense.submittedBy}
                        </p>
                      </TableCell>
                      <TableCell className="py-3">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-sm text-xs font-semibold border ${
                            CATEGORY_COLORS[expense.category] ??
                            "bg-muted text-muted-foreground border-border"
                          }`}
                        >
                          {expense.category}
                        </span>
                      </TableCell>
                      <TableCell className="py-3 text-right font-mono text-sm font-semibold text-foreground">
                        {formatCurrency(expense.amount)}
                      </TableCell>
                      <TableCell className="py-3 text-sm text-muted-foreground whitespace-nowrap">
                        {formatDate(expense.date)}
                      </TableCell>
                      <TableCell className="py-3 text-sm text-muted-foreground max-w-[160px]">
                        <span className="truncate block">
                          {expense.projectName}
                        </span>
                      </TableCell>
                      <TableCell className="py-3">
                        {expense.approved ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-chart-3">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Approved
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                            <Clock className="w-3.5 h-3.5" />
                            Pending
                          </span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Table footer summary */}
          {filtered.length > 0 && (
            <div className="px-4 py-3 border-t border-border bg-muted/20 flex items-center justify-between text-xs text-muted-foreground">
              <span>
                {filtered.length} record{filtered.length !== 1 ? "s" : ""}
              </span>
              <span className="font-semibold text-foreground">
                Subtotal:{" "}
                {formatCurrency(filtered.reduce((s, e) => s + e.amount, 0))}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
