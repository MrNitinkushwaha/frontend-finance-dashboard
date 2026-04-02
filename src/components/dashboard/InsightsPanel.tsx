import { useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Lightbulb, BarChart3 } from "lucide-react";
import { useFinance } from "@/context/FinanceContext";

export default function InsightsPanel() {
  const { transactions } = useFinance();

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === "expense");
    const results: { icon: typeof TrendingUp; title: string; value: string; detail: string; color: string }[] = [];

    // Highest spending category
    const catMap: Record<string, number> = {};
    expenses.forEach(t => { catMap[t.category] = (catMap[t.category] || 0) + t.amount; });
    const sorted = Object.entries(catMap).sort(([, a], [, b]) => b - a);
    if (sorted.length > 0) {
      results.push({
        icon: TrendingUp,
        title: "Top Spending Category",
        value: sorted[0][0],
        detail: `$${sorted[0][1].toFixed(0)} total spent`,
        color: "text-destructive",
      });
    }

    // Monthly comparison
    const byMonth: Record<string, number> = {};
    expenses.forEach(t => {
      const m = t.date.substring(0, 7);
      byMonth[m] = (byMonth[m] || 0) + t.amount;
    });
    const months = Object.entries(byMonth).sort(([a], [b]) => b.localeCompare(a));
    if (months.length >= 2) {
      const diff = months[0][1] - months[1][1];
      const pct = ((diff / months[1][1]) * 100).toFixed(1);
      results.push({
        icon: diff > 0 ? TrendingUp : TrendingDown,
        title: "Monthly Comparison",
        value: `${diff > 0 ? "+" : ""}${pct}%`,
        detail: `Spending ${diff > 0 ? "increased" : "decreased"} vs last month`,
        color: diff > 0 ? "text-destructive" : "text-success",
      });
    }

    // Average transaction
    if (expenses.length > 0) {
      const avg = expenses.reduce((s, t) => s + t.amount, 0) / expenses.length;
      results.push({
        icon: BarChart3,
        title: "Avg Expense",
        value: `$${avg.toFixed(0)}`,
        detail: `Across ${expenses.length} transactions`,
        color: "text-primary",
      });
    }

    // Biggest single expense
    if (expenses.length > 0) {
      const biggest = expenses.reduce((a, b) => a.amount > b.amount ? a : b);
      results.push({
        icon: Lightbulb,
        title: "Largest Expense",
        value: `$${biggest.amount.toFixed(0)}`,
        detail: biggest.description,
        color: "text-warning",
      });
    }

    return results;
  }, [transactions]);

  if (insights.length === 0) {
    return (
      <div className="rounded-xl bg-card border border-border p-5">
        <h3 className="text-base font-display font-semibold mb-2">Insights</h3>
        <p className="text-sm text-muted-foreground">Add some transactions to see insights.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-card border border-border p-5">
      <h3 className="text-base font-display font-semibold mb-4">Insights</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {insights.map((ins, i) => (
          <motion.div key={ins.title} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-start gap-3 rounded-lg bg-muted/40 p-3">
            <ins.icon className={`h-5 w-5 mt-0.5 ${ins.color} shrink-0`} />
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{ins.title}</p>
              <p className="font-display font-semibold text-lg leading-tight">{ins.value}</p>
              <p className="text-xs text-muted-foreground truncate">{ins.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
