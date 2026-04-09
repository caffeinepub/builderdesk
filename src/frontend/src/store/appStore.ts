import { create } from "zustand";
import { dummyAlerts, dummyExpenses, dummyMaterials } from "../data/dummy";
import type { Alert, Expense, Material, NavSection } from "../types";

interface AppState {
  // Navigation
  activeSection: NavSection;
  sidebarOpen: boolean;
  setActiveSection: (section: NavSection) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;

  // Materials
  materials: Material[];
  addMaterial: (material: Omit<Material, "id" | "lastUpdated">) => void;
  updateMaterial: (id: string, updates: Partial<Omit<Material, "id">>) => void;
  deleteMaterial: (id: string) => void;

  // Expenses
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, "id" | "approved">) => void;

  // Alerts
  alerts: Alert[];
  dismissAlert: (id: string) => void;
  toggleAlertRead: (id: string) => void;
  deleteAlert: (id: string) => void;
  unreadAlertCount: () => number;
}

export const useAppStore = create<AppState>()((set, get) => ({
  activeSection: "dashboard",
  sidebarOpen: true,
  materials: dummyMaterials,
  expenses: dummyExpenses,
  alerts: dummyAlerts,

  setActiveSection: (section) => set({ activeSection: section }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  addMaterial: (material) => {
    const newMaterial: Material = {
      ...material,
      id: `mat-${Date.now()}`,
      lastUpdated: new Date().toISOString().split("T")[0],
    };
    set((s) => ({ materials: [newMaterial, ...s.materials] }));
  },

  updateMaterial: (id, updates) => {
    set((s) => ({
      materials: s.materials.map((m) =>
        m.id === id
          ? {
              ...m,
              ...updates,
              lastUpdated: new Date().toISOString().split("T")[0],
            }
          : m,
      ),
    }));
  },

  deleteMaterial: (id) => {
    set((s) => ({ materials: s.materials.filter((m) => m.id !== id) }));
  },

  addExpense: (expense) => {
    const newExpense: Expense = {
      ...expense,
      id: `exp-${Date.now()}`,
      approved: false,
    };
    set((s) => ({ expenses: [newExpense, ...s.expenses] }));
  },

  dismissAlert: (id) => {
    set((s) => ({
      alerts: s.alerts.map((a) =>
        a.id === id ? { ...a, dismissed: true } : a,
      ),
    }));
  },

  toggleAlertRead: (id) => {
    set((s) => ({
      alerts: s.alerts.map((a) =>
        a.id === id ? { ...a, dismissed: !a.dismissed } : a,
      ),
    }));
  },

  deleteAlert: (id) => {
    set((s) => ({ alerts: s.alerts.filter((a) => a.id !== id) }));
  },

  unreadAlertCount: () => get().alerts.filter((a) => !a.dismissed).length,
}));
