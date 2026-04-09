import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Edit2, Trash2 } from "lucide-react";
import type { Material, MaterialStatus } from "../types";

function StatusBadge({ status }: { status: MaterialStatus }) {
  const styles: Record<MaterialStatus, string> = {
    "In Stock": "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
    "Low Stock": "bg-yellow-500/15 text-yellow-400 border-yellow-500/25",
    "Out of Stock": "bg-destructive/15 text-destructive border-destructive/25",
  };
  return (
    <Badge
      variant="outline"
      className={cn("text-[11px] font-medium border", styles[status])}
    >
      {status}
    </Badge>
  );
}

function formatCurrency(n: number) {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });
}

interface MaterialTableProps {
  materials: Material[];
  onEdit: (material: Material) => void;
  onDelete: (id: string) => void;
}

export function MaterialTable({
  materials,
  onEdit,
  onDelete,
}: MaterialTableProps) {
  if (materials.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-16 text-center"
        data-ocid="materials-empty"
      >
        <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center mb-4">
          <span className="text-2xl">📦</span>
        </div>
        <p className="font-display font-semibold text-foreground text-sm">
          No materials found
        </p>
        <p className="text-xs text-muted-foreground mt-1 max-w-xs">
          Try adjusting your search or filters, or add a new material to get
          started.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto" data-ocid="materials-table">
      <table className="w-full text-sm min-w-[700px]">
        <thead>
          <tr className="border-b border-border bg-muted/30">
            <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Name
            </th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">
              Category
            </th>
            <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Qty
            </th>
            <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">
              Unit Price
            </th>
            <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">
              Total Cost
            </th>
            <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Status
            </th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">
              Project
            </th>
            <th className="px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {materials.map((m, i) => (
            <tr
              key={m.id}
              className={cn(
                "border-b border-border/60 hover:bg-muted/20 transition-colors group",
                i % 2 === 1 && "bg-muted/10",
              )}
              data-ocid={`material-row-${m.id}`}
            >
              <td className="px-4 py-3">
                <div className="font-medium text-foreground truncate max-w-[180px]">
                  {m.name}
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5 md:hidden">
                  {m.category}
                </div>
              </td>
              <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                <span className="text-xs">{m.category}</span>
              </td>
              <td className="px-4 py-3 text-right font-mono text-sm text-foreground">
                {m.quantity.toLocaleString()}
                <span className="text-muted-foreground text-[11px] ml-1">
                  {m.unit}
                </span>
              </td>
              <td className="px-4 py-3 text-right font-mono text-sm text-muted-foreground hidden sm:table-cell">
                {formatCurrency(m.unitPrice)}
              </td>
              <td className="px-4 py-3 text-right font-mono text-sm font-semibold text-foreground hidden sm:table-cell">
                {formatCurrency(m.quantity * m.unitPrice)}
              </td>
              <td className="px-4 py-3 text-center">
                <StatusBadge status={m.status} />
              </td>
              <td className="px-4 py-3 hidden lg:table-cell">
                <span className="text-xs text-muted-foreground truncate max-w-[140px] block">
                  {m.project}
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                    onClick={() => onEdit(m)}
                    aria-label={`Edit ${m.name}`}
                    data-ocid={`edit-material-${m.id}`}
                  >
                    <Edit2 size={13} />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive"
                    onClick={() => onDelete(m.id)}
                    aria-label={`Delete ${m.name}`}
                    data-ocid={`delete-material-${m.id}`}
                  >
                    <Trash2 size={13} />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
