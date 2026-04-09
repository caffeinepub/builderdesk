export type MaterialStatus = "In Stock" | "Low Stock" | "Out of Stock";

export type MaterialCategory =
  | "Steel & Metals"
  | "Concrete & Masonry"
  | "Lumber & Wood"
  | "Plumbing"
  | "Electrical"
  | "Fasteners & Hardware"
  | "Insulation"
  | "Roofing"
  | "Other";

export interface Material {
  id: string;
  name: string;
  category: MaterialCategory;
  quantity: number;
  unit: string;
  unitPrice: number;
  project: string;
  status: MaterialStatus;
  supplier: string;
  lastUpdated: string;
  // legacy alias kept for backward compat
  unitCost?: number;
}

export type ExpenseCategory =
  | "Materials"
  | "Labor"
  | "Equipment"
  | "Subcontractor"
  | "Overhead";

export interface Expense {
  id: string;
  projectName: string;
  category: ExpenseCategory;
  description: string;
  amount: number;
  date: string;
  submittedBy: string;
  approved: boolean;
}

export type AlertSeverity = "critical" | "high" | "medium" | "low" | "info";

export interface Alert {
  id: string;
  severity: AlertSeverity;
  title: string;
  description: string;
  timestamp: string;
  dismissed: boolean;
  projectName: string;
}

export interface DashboardStats {
  totalExpensesThisMonth: number;
  pendingApprovals: number;
  materialsLowStock: number;
  activeProjects: number;
  totalBudget: number;
  budgetUsed: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Project Manager" | "Site Supervisor" | "Viewer";
  avatar?: string;
}

export type NavSection = "dashboard" | "materials" | "expenses" | "alerts";
