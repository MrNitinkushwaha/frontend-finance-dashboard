import { useState } from "react";
import { Search, ArrowUpDown, Plus, Pencil, Trash2, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useFinance } from "@/context/FinanceContext";
import { categories, TransactionCategory, TransactionType } from "@/data/mockData";
import TransactionForm from "./TransactionForm";

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

export default function TransactionsTable() {
  const { filteredTransactions, filters, setFilters, role, deleteTransaction } = useFinance();
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const isAdmin = role === "admin";

  const exportCSV = () => {
    const header = "Date,Description,Category,Type,Amount\n";
    const rows = filteredTransactions.map(t => `${t.date},${t.description},${t.category},${t.type},${t.amount}`).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "transactions.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const toggleSort = (field: "date" | "amount") => {
    setFilters(f => ({
      ...f,
      sortBy: field,
      sortOrder: f.sortBy === field && f.sortOrder === "desc" ? "asc" : "desc",
    }));
  };

  return (
    <div className="rounded-xl bg-card border border-border p-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <h3 className="text-base font-display font-semibold">Transactions</h3>
        <div className="flex items-center gap-2 flex-wrap">
          {isAdmin && (
            <button onClick={() => { setEditId(null); setShowForm(true); }}
              className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition">
              <Plus className="h-4 w-4" /> Add
            </button>
          )}
          <button onClick={exportCSV}
            className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground hover:opacity-80 transition">
            <Download className="h-4 w-4" /> CSV
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search transactions..."
            value={filters.search}
            onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-secondary/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <select value={filters.type} onChange={e => setFilters(f => ({ ...f, type: e.target.value as TransactionType | "all" }))}
          className="rounded-lg bg-secondary/50 border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={filters.category} onChange={e => setFilters(f => ({ ...f, category: e.target.value as TransactionCategory | "all" }))}
          className="rounded-lg bg-secondary/50 border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
          <option value="all">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-4">
            <TransactionForm editId={editId} onClose={() => setShowForm(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <div className="overflow-x-auto -mx-5 px-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-muted-foreground border-b border-border">
              <th className="text-left py-2 font-medium cursor-pointer select-none" onClick={() => toggleSort("date")}>
                <span className="inline-flex items-center gap-1">Date <ArrowUpDown className="h-3 w-3" /></span>
              </th>
              <th className="text-left py-2 font-medium">Description</th>
              <th className="text-left py-2 font-medium hidden sm:table-cell">Category</th>
              <th className="text-right py-2 font-medium cursor-pointer select-none" onClick={() => toggleSort("amount")}>
                <span className="inline-flex items-center gap-1 justify-end">Amount <ArrowUpDown className="h-3 w-3" /></span>
              </th>
              {isAdmin && <th className="text-right py-2 font-medium w-20">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr><td colSpan={isAdmin ? 5 : 4} className="text-center py-10 text-muted-foreground">No transactions found</td></tr>
            ) : (
              filteredTransactions.map(t => (
                <motion.tr key={t.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-2.5">{new Date(t.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</td>
                  <td className="py-2.5">
                    <span>{t.description}</span>
                    <span className="sm:hidden text-xs text-muted-foreground block">{t.category}</span>
                  </td>
                  <td className="py-2.5 hidden sm:table-cell">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-secondary text-xs">{t.category}</span>
                  </td>
                  <td className={`py-2.5 text-right font-medium ${t.type === "income" ? "text-success" : "text-destructive"}`}>
                    {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                  </td>
                  {isAdmin && (
                    <td className="py-2.5 text-right">
                      <div className="inline-flex gap-1">
                        <button onClick={() => { setEditId(t.id); setShowForm(true); }} className="p-1 rounded hover:bg-muted transition">
                          <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
                        </button>
                        <button onClick={() => deleteTransaction(t.id)} className="p-1 rounded hover:bg-destructive/10 transition">
                          <Trash2 className="h-3.5 w-3.5 text-destructive" />
                        </button>
                      </div>
                    </td>
                  )}
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
