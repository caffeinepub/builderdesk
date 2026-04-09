import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { AlertTriangle, Package, PlusCircle, Search, X } from "lucide-react";
import { useState } from "react";
import { MaterialForm } from "../components/MaterialForm";
import { MaterialTable } from "../components/MaterialTable";
import { MATERIAL_CATEGORIES } from "../data/dummy";
import { useAppStore } from "../store/appStore";
import type { Material, MaterialCategory } from "../types";

function formatCurrency(n: number) {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

type View = "table" | "add" | "edit";

export function MaterialsPage() {
  const { materials, addMaterial, updateMaterial, deleteMaterial } =
    useAppStore();

  const [view, setView] = useState<View>("table");
  const [editTarget, setEditTarget] = useState<Material | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<MaterialCategory | "">(
    "",
  );

  // ── Computed ──────────────────────────────────────────────────────────────
  const filtered = materials.filter((m) => {
    const q = search.toLowerCase();
    const matchesSearch =
      m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q);
    const matchesCategory = !categoryFilter || m.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const totalCost = materials.reduce(
    (sum, m) => sum + m.quantity * m.unitPrice,
    0,
  );

  const lowStockCount = materials.filter((m) => m.status !== "In Stock").length;

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleEdit = (material: Material) => {
    setEditTarget(material);
    setView("edit");
  };

  const handleDelete = (id: string) => {
    setDeleteConfirmId(id);
  };

  const confirmDelete = () => {
    if (deleteConfirmId) {
      deleteMaterial(deleteConfirmId);
      setDeleteConfirmId(null);
    }
  };

  const handleAddSubmit = (data: Omit<Material, "id" | "lastUpdated">) => {
    addMaterial(data);
  };

  const handleEditSubmit = (data: Omit<Material, "id" | "lastUpdated">) => {
    if (editTarget) {
      updateMaterial(editTarget.id, data);
      setView("table");
      setEditTarget(null);
    }
  };

  const handleCancelEdit = () => {
    setView("table");
    setEditTarget(null);
  };

  const deletingMaterial = materials.find((m) => m.id === deleteConfirmId);

  return (
    <div className="p-4 md:p-6 space-y-5">
      {/* ── Page Header ────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-xl text-foreground">
            Materials Inventory
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Track and manage all construction materials across projects
          </p>
        </div>
        <Button
          type="button"
          className="btn-primary flex items-center gap-2 self-start sm:self-auto"
          onClick={() => setView((v) => (v === "add" ? "table" : "add"))}
          data-ocid="toggle-add-material"
        >
          {view === "add" ? (
            <>
              <X size={14} /> Cancel
            </>
          ) : (
            <>
              <PlusCircle size={14} /> Add Material
            </>
          )}
        </Button>
      </div>

      {/* ── Summary Stats ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div className="card-elevated p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center text-primary flex-shrink-0">
            <Package size={16} />
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground uppercase tracking-wide font-medium">
              Total Items
            </p>
            <p className="font-display font-bold text-lg text-foreground">
              {materials.length}
            </p>
          </div>
        </div>

        <div className="card-elevated p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center text-accent flex-shrink-0">
            <span className="text-sm font-bold">$</span>
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground uppercase tracking-wide font-medium">
              Total Value
            </p>
            <p className="font-display font-bold text-lg text-foreground">
              {formatCurrency(totalCost)}
            </p>
          </div>
        </div>

        <div className="card-elevated p-4 flex items-center gap-3 col-span-2 sm:col-span-1">
          <div
            className={cn(
              "w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0",
              lowStockCount > 0
                ? "bg-yellow-500/15 text-yellow-400"
                : "bg-emerald-500/15 text-emerald-400",
            )}
          >
            <AlertTriangle size={16} />
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground uppercase tracking-wide font-medium">
              Needs Attention
            </p>
            <p
              className={cn(
                "font-display font-bold text-lg",
                lowStockCount > 0 ? "text-yellow-400" : "text-emerald-400",
              )}
            >
              {lowStockCount} items
            </p>
          </div>
        </div>
      </div>

      {/* ── Main Layout ────────────────────────────────────────────────── */}
      <div
        className={cn(
          "grid gap-5",
          view === "add" || view === "edit"
            ? "grid-cols-1 xl:grid-cols-3"
            : "grid-cols-1",
        )}
      >
        {/* Table panel */}
        <div
          className={cn(
            "card-elevated overflow-hidden",
            (view === "add" || view === "edit") && "xl:col-span-2",
          )}
        >
          {/* Search + filter bar */}
          <div className="flex flex-col sm:flex-row gap-2 px-4 py-3 border-b border-border bg-muted/20">
            <div className="relative flex-1">
              <Search
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or category…"
                className="pl-8 h-8 bg-background text-sm"
                data-ocid="material-search"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as MaterialCategory | "")
              }
              className="h-8 rounded-md border border-input bg-background px-3 text-sm text-foreground min-w-[160px]"
              data-ocid="material-category-filter"
            >
              <option value="">All Categories</option>
              {MATERIAL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {(search || categoryFilter) && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-8 px-2 text-muted-foreground hover:text-foreground"
                onClick={() => {
                  setSearch("");
                  setCategoryFilter("");
                }}
                data-ocid="clear-filters"
              >
                <X size={13} />
              </Button>
            )}
          </div>

          {/* Results count */}
          <div className="px-4 py-2 border-b border-border/50 bg-background flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              Showing{" "}
              <span className="font-semibold text-foreground">
                {filtered.length}
              </span>{" "}
              of {materials.length} materials
            </span>
            {categoryFilter && (
              <Badge
                variant="outline"
                className="text-[10px] border-primary/30 text-primary bg-primary/5"
              >
                {categoryFilter}
              </Badge>
            )}
          </div>

          <MaterialTable
            materials={filtered}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>

        {/* Sidebar form panel */}
        {(view === "add" || view === "edit") && (
          <div className="card-elevated p-5">
            <div className="flex items-center gap-2 mb-4">
              <Package size={15} className="text-accent" />
              <h2 className="font-display font-semibold text-sm text-foreground">
                {view === "add" ? "Add New Material" : "Edit Material"}
              </h2>
            </div>
            <MaterialForm
              key={editTarget?.id ?? "add"}
              initial={view === "edit" ? (editTarget ?? undefined) : undefined}
              onSubmit={view === "add" ? handleAddSubmit : handleEditSubmit}
              onCancel={view === "edit" ? handleCancelEdit : undefined}
              mode={view}
            />
          </div>
        )}
      </div>

      {/* ── Delete Confirmation ─────────────────────────────────────────── */}
      {deleteConfirmId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 backdrop-blur-sm"
          data-ocid="delete-confirm-modal"
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-label="Confirm delete material"
            className="card-elevated p-6 w-full max-w-sm mx-4 space-y-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-destructive/15 flex items-center justify-center text-destructive flex-shrink-0 mt-0.5">
                <AlertTriangle size={16} />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground text-sm">
                  Delete Material
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Remove{" "}
                  <span className="font-medium text-foreground">
                    {deletingMaterial?.name}
                  </span>{" "}
                  from inventory? This action cannot be undone.
                </p>
              </div>
            </div>
            <div className="flex gap-2 justify-end">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setDeleteConfirmId(null)}
                data-ocid="delete-cancel"
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={confirmDelete}
                data-ocid="delete-confirm"
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
