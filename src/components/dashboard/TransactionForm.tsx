import { useState, useEffect } from "react";
import { useFinance } from "@/context/FinanceContext";
import { incomeCategories, expenseCategories, TransactionCategory, TransactionType } from "@/data/mockData";
import { X } from "lucide-react";

interface Props {
  editId: string | null;
  onClose: () => void;
}

export default function TransactionForm({ editId, onClose }: Props) {
  const { transactions, addTransaction, editTransaction } = useFinance();
  const existing = editId ? transactions.find(t => t.id === editId) : null;

  const [type, setType] = useState<TransactionType>(existing?.type || "expense");
  const [description, setDescription] = useState(existing?.description || "");
  const [amount, setAmount] = useState(existing?.amount.toString() || "");
  const [category, setCategory] = useState<TransactionCategory>(existing?.category || "Food & Dining");
  const [date, setDate] = useState(existing?.date || new Date().toISOString().split("T")[0]);

  const cats = type === "income" ? incomeCategories : expenseCategories;

  useEffect(() => {
    if (!cats.includes(category)) setCategory(cats[0]);
  }, [type]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !date) return;
    const data = { date, description, amount: parseFloat(amount), category, type };
    if (editId) editTransaction(editId, data);
    else addTransaction(data);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-lg bg-muted/50 border border-border p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-display font-semibold">{editId ? "Edit" : "New"} Transaction</h4>
        <button type="button" onClick={onClose} className="p-1 rounded hover:bg-muted"><X className="h-4 w-4" /></button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex gap-2">
          {(["expense", "income"] as TransactionType[]).map(t => (
            <button key={t} type="button" onClick={() => setType(t)}
              className={`flex-1 py-1.5 rounded-lg text-sm font-medium transition ${type === t ? (t === "income" ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground") : "bg-secondary text-secondary-foreground"}`}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        <input type="date" value={date} onChange={e => setDate(e.target.value)}
          className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)}
          className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        <input type="number" step="0.01" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)}
          className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        <select value={category} onChange={e => setCategory(e.target.value as TransactionCategory)}
          className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
          {cats.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <button type="submit"
          className="rounded-lg bg-primary text-primary-foreground px-4 py-1.5 text-sm font-medium hover:opacity-90 transition">
          {editId ? "Update" : "Add"} Transaction
        </button>
      </div>
    </form>
  );
}
