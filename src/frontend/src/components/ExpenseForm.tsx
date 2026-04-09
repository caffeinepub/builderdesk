import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  CalendarDays,
  DollarSign,
  FolderKanban,
  PlusCircle,
  Tag,
} from "lucide-react";
import { useState } from "react";
import { EXPENSE_CATEGORIES, PROJECTS } from "../data/dummy";
import { useAppStore } from "../store/appStore";
import type { ExpenseCategory } from "../types";

interface FormValues {
  description: string;
  category: ExpenseCategory | "";
  amount: string;
  date: string;
  projectName: string;
  submittedBy: string;
}

const EMPTY: FormValues = {
  description: "",
  category: "",
  amount: "",
  date: new Date().toISOString().split("T")[0],
  projectName: "",
  submittedBy: "",
};

export function ExpenseForm() {
  const addExpense = useAppStore((s) => s.addExpense);
  const [form, setForm] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormValues, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  function set(field: keyof FormValues, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate(): boolean {
    const e: Partial<Record<keyof FormValues, string>> = {};
    if (!form.description.trim()) e.description = "Required";
    if (!form.category) e.category = "Required";
    if (
      !form.amount ||
      Number.isNaN(Number(form.amount)) ||
      Number(form.amount) <= 0
    )
      e.amount = "Enter a valid amount";
    if (!form.date) e.date = "Required";
    if (!form.projectName) e.projectName = "Required";
    if (!form.submittedBy.trim()) e.submittedBy = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    addExpense({
      description: form.description.trim(),
      category: form.category as ExpenseCategory,
      amount: Number(form.amount),
      date: form.date,
      projectName: form.projectName,
      submittedBy: form.submittedBy.trim(),
    });
    setForm(EMPTY);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card-elevated p-6 space-y-5"
      data-ocid="expense-form"
    >
      <div className="flex items-center gap-2 mb-1">
        <PlusCircle className="text-accent w-5 h-5" />
        <h2 className="text-base font-semibold font-display text-foreground">
          Add Expense
        </h2>
      </div>

      {submitted && (
        <div className="bg-accent/10 border border-accent/30 text-accent rounded-md px-4 py-2.5 text-sm font-medium">
          ✓ Expense added successfully
        </div>
      )}

      {/* Description */}
      <div className="space-y-1.5">
        <Label
          htmlFor="exp-description"
          className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
        >
          Description
        </Label>
        <Textarea
          id="exp-description"
          data-ocid="expense-description"
          placeholder="e.g. Steel rebar bulk order – Phase 3 foundation"
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          rows={2}
          className="resize-none bg-background text-foreground border-input placeholder:text-muted-foreground"
        />
        {errors.description && (
          <p className="text-destructive text-xs">{errors.description}</p>
        )}
      </div>

      {/* Category + Amount row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5" /> Category
          </Label>
          <Select
            value={form.category}
            onValueChange={(v) => set("category", v)}
          >
            <SelectTrigger
              data-ocid="expense-category"
              className="bg-background border-input text-foreground"
            >
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {EXPENSE_CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.category && (
            <p className="text-destructive text-xs">{errors.category}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="exp-amount"
            className="text-xs font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-1.5"
          >
            <DollarSign className="w-3.5 h-3.5" /> Amount (USD)
          </Label>
          <Input
            id="exp-amount"
            data-ocid="expense-amount"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) => set("amount", e.target.value)}
            className="bg-background border-input text-foreground placeholder:text-muted-foreground"
          />
          {errors.amount && (
            <p className="text-destructive text-xs">{errors.amount}</p>
          )}
        </div>
      </div>

      {/* Date + Project row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label
            htmlFor="exp-date"
            className="text-xs font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-1.5"
          >
            <CalendarDays className="w-3.5 h-3.5" /> Date
          </Label>
          <Input
            id="exp-date"
            data-ocid="expense-date"
            type="date"
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
            className="bg-background border-input text-foreground"
          />
          {errors.date && (
            <p className="text-destructive text-xs">{errors.date}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
            <FolderKanban className="w-3.5 h-3.5" /> Project
          </Label>
          <Select
            value={form.projectName}
            onValueChange={(v) => set("projectName", v)}
          >
            <SelectTrigger
              data-ocid="expense-project"
              className="bg-background border-input text-foreground"
            >
              <SelectValue placeholder="Select project" />
            </SelectTrigger>
            <SelectContent>
              {PROJECTS.map((p) => (
                <SelectItem key={p} value={p}>
                  {p}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.projectName && (
            <p className="text-destructive text-xs">{errors.projectName}</p>
          )}
        </div>
      </div>

      {/* Submitted By */}
      <div className="space-y-1.5">
        <Label
          htmlFor="exp-submitted-by"
          className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
        >
          Submitted By
        </Label>
        <Input
          id="exp-submitted-by"
          data-ocid="expense-submitted-by"
          placeholder="Your name"
          value={form.submittedBy}
          onChange={(e) => set("submittedBy", e.target.value)}
          className="bg-background border-input text-foreground placeholder:text-muted-foreground"
        />
        {errors.submittedBy && (
          <p className="text-destructive text-xs">{errors.submittedBy}</p>
        )}
      </div>

      <Button
        type="submit"
        data-ocid="expense-submit"
        className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold transition-smooth"
      >
        <PlusCircle className="w-4 h-4 mr-2" />
        Add Expense
      </Button>
    </form>
  );
}
