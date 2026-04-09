import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, X } from "lucide-react";
import { useEffect, useState } from "react";
import { MATERIAL_CATEGORIES, PROJECTS } from "../data/dummy";
import type { Material, MaterialCategory, MaterialStatus } from "../types";

type FormData = {
  name: string;
  category: MaterialCategory;
  quantity: string;
  unit: string;
  unitPrice: string;
  project: string;
  status: MaterialStatus;
  supplier: string;
};

const defaultForm: FormData = {
  name: "",
  category: "Other",
  quantity: "",
  unit: "units",
  unitPrice: "",
  project: PROJECTS[0],
  status: "In Stock",
  supplier: "",
};

const STATUS_OPTIONS: MaterialStatus[] = [
  "In Stock",
  "Low Stock",
  "Out of Stock",
];

interface MaterialFormProps {
  initial?: Material;
  onSubmit: (data: Omit<Material, "id" | "lastUpdated">) => void;
  onCancel?: () => void;
  mode?: "add" | "edit";
}

export function MaterialForm({
  initial,
  onSubmit,
  onCancel,
  mode = "add",
}: MaterialFormProps) {
  const [form, setForm] = useState<FormData>(defaultForm);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name,
        category: initial.category,
        quantity: String(initial.quantity),
        unit: initial.unit,
        unitPrice: String(initial.unitPrice),
        project: initial.project,
        status: initial.status,
        supplier: initial.supplier ?? "",
      });
    }
  }, [initial]);

  const set = (k: keyof FormData, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.quantity) return;

    onSubmit({
      name: form.name.trim(),
      category: form.category,
      quantity: Number.parseInt(form.quantity, 10) || 0,
      unit: form.unit.trim() || "units",
      unitPrice: Number.parseFloat(form.unitPrice) || 0,
      project: form.project,
      status: form.status,
      supplier: form.supplier.trim(),
    });

    if (mode === "add") {
      setForm(defaultForm);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  const selectCls =
    "w-full h-9 rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring";

  const labelCls =
    "text-xs font-medium text-muted-foreground uppercase tracking-wide";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3"
      data-ocid={mode === "add" ? "add-material-form" : "edit-material-form"}
    >
      <div className="space-y-1.5">
        <Label className={labelCls}>Item Name *</Label>
        <Input
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="e.g. Steel Rebar #5"
          className="bg-background border-border"
          required
          data-ocid="material-name-input"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className={labelCls}>Category</Label>
          <select
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
            className={selectCls}
            data-ocid="material-category-select"
          >
            {MATERIAL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label className={labelCls}>Status</Label>
          <select
            value={form.status}
            onChange={(e) => set("status", e.target.value)}
            className={selectCls}
            data-ocid="material-status-select"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className={labelCls}>Quantity *</Label>
          <Input
            type="number"
            min="0"
            value={form.quantity}
            onChange={(e) => set("quantity", e.target.value)}
            placeholder="0"
            className="bg-background border-border"
            required
            data-ocid="material-quantity-input"
          />
        </div>
        <div className="space-y-1.5">
          <Label className={labelCls}>Unit</Label>
          <Input
            value={form.unit}
            onChange={(e) => set("unit", e.target.value)}
            placeholder="bags, pieces…"
            className="bg-background border-border"
            data-ocid="material-unit-input"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label className={labelCls}>Unit Price ($)</Label>
        <Input
          type="number"
          min="0"
          step="0.01"
          value={form.unitPrice}
          onChange={(e) => set("unitPrice", e.target.value)}
          placeholder="0.00"
          className="bg-background border-border"
          data-ocid="material-unit-price-input"
        />
      </div>

      <div className="space-y-1.5">
        <Label className={labelCls}>Project</Label>
        <select
          value={form.project}
          onChange={(e) => set("project", e.target.value)}
          className={selectCls}
          data-ocid="material-project-select"
        >
          {PROJECTS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <Label className={labelCls}>Supplier</Label>
        <Input
          value={form.supplier}
          onChange={(e) => set("supplier", e.target.value)}
          placeholder="Supplier name"
          className="bg-background border-border"
          data-ocid="material-supplier-input"
        />
      </div>

      <div className="flex gap-2 pt-1">
        <Button
          type="submit"
          className="flex-1 btn-primary"
          data-ocid="material-form-submit"
        >
          {mode === "add" ? "Add Material" : "Save Changes"}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            className="px-3"
            onClick={onCancel}
            data-ocid="material-form-cancel"
          >
            <X size={14} />
          </Button>
        )}
      </div>

      {success && (
        <div
          className="flex items-center gap-2 text-emerald-400 text-sm"
          data-ocid="material-add-success"
        >
          <CheckCircle size={14} />
          Material added successfully
        </div>
      )}
    </form>
  );
}
