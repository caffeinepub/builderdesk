import { useMemo } from "react";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { EXPENSE_CATEGORIES } from "../data/dummy";
import type { Expense } from "../types";

interface Props {
  expenses: Expense[];
}

const COLORS = [
  "oklch(0.62 0.24 44)", // accent – orange
  "oklch(0.72 0.09 254)", // primary – indigo
  "oklch(0.65 0.2 184)", // teal
  "oklch(0.75 0.15 107)", // green
  "oklch(0.65 0.19 22)", // red
];

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

interface CustomLabelProps {
  cx: number;
  cy: number;
  midAngle: number;
  innerRadius: number;
  outerRadius: number;
  percent: number;
}

function PieLabel({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: CustomLabelProps) {
  if (percent < 0.05) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      className="text-xs font-semibold"
      style={{ fontSize: "11px", fontWeight: 600 }}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

interface TooltipPayload {
  name: string;
  value: number;
  fill?: string;
  color?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg text-sm">
      {label && <p className="text-muted-foreground text-xs mb-1">{label}</p>}
      {payload.map((p) => (
        <p key={p.name} className="font-semibold text-foreground">
          <span style={{ color: p.fill ?? p.color }}>{p.name}: </span>
          {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
}

export function ExpenseChart({ expenses }: Props) {
  const categoryData = useMemo(() => {
    const totals: Record<string, number> = {};
    for (const cat of EXPENSE_CATEGORIES) totals[cat] = 0;
    for (const exp of expenses) {
      totals[exp.category] = (totals[exp.category] ?? 0) + exp.amount;
    }
    return EXPENSE_CATEGORIES.map((cat, i) => ({
      name: cat,
      value: totals[cat] ?? 0,
      fill: COLORS[i % COLORS.length],
    })).filter((d) => d.value > 0);
  }, [expenses]);

  const barData = useMemo(() => {
    return categoryData.map((d) => ({
      category: d.name,
      amount: d.value,
      fill: d.fill,
    }));
  }, [categoryData]);

  const total = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses],
  );

  if (expenses.length === 0) {
    return (
      <div className="card-elevated p-6 flex flex-col items-center justify-center min-h-[200px] gap-3">
        <p className="text-muted-foreground text-sm">
          No expense data to chart.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Total badge */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Category Breakdown
        </h3>
        <span className="text-xs text-muted-foreground">
          Total:{" "}
          <span className="text-foreground font-semibold">
            {formatCurrency(total)}
          </span>
        </span>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Bar chart */}
        <div className="card-elevated p-4">
          <p className="text-xs font-medium text-muted-foreground mb-3">
            Spend by Category
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={barData}
              margin={{ top: 4, right: 8, bottom: 4, left: 0 }}
            >
              <XAxis
                dataKey="category"
                tick={{ fontSize: 11, fill: "oklch(0.55 0 0)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "oklch(0.55 0 0)" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ fill: "oklch(0.25 0 0 / 0.4)" }}
              />
              <Bar dataKey="amount" name="Amount" radius={[4, 4, 0, 0]}>
                {barData.map((entry) => (
                  <Cell key={`cell-${entry.category}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="card-elevated p-4">
          <p className="text-xs font-medium text-muted-foreground mb-3">
            Distribution
          </p>
          <div className="flex gap-4 items-center">
            <ResponsiveContainer width="60%" height={220}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  labelLine={false}
                  label={(props: CustomLabelProps) => <PieLabel {...props} />}
                >
                  {categoryData.map((entry) => (
                    <Cell key={`pie-cell-${entry.name}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            {/* Legend */}
            <div className="flex-1 space-y-2 min-w-0">
              {categoryData.map((entry) => (
                <div
                  key={entry.name}
                  className="flex items-center gap-2 min-w-0"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ background: entry.fill }}
                  />
                  <span className="text-xs text-muted-foreground truncate">
                    {entry.name}
                  </span>
                  <span className="ml-auto text-xs font-medium text-foreground flex-shrink-0">
                    {formatCurrency(entry.value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
