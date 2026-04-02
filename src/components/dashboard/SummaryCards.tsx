import { motion } from "framer-motion";
import { DollarSign, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { useFinance } from "@/context/FinanceContext";

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const cards = [
  { key: "balance", label: "Total Balance", icon: Wallet, color: "text-primary" },
  { key: "income", label: "Total Income", icon: TrendingUp, color: "text-success" },
  { key: "expenses", label: "Total Expenses", icon: TrendingDown, color: "text-destructive" },
  { key: "savings", label: "Savings Rate", icon: DollarSign, color: "text-warning" },
] as const;

export default function SummaryCards() {
  const { balance, totalIncome, totalExpenses } = useFinance();
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100) : 0;

  const values: Record<string, string> = {
    balance: formatCurrency(balance),
    income: formatCurrency(totalIncome),
    expenses: formatCurrency(totalExpenses),
    savings: `${savingsRate.toFixed(1)}%`,
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.key}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.35 }}
          className="rounded-xl bg-card border border-border p-5 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">{card.label}</span>
            <card.icon className={`h-5 w-5 ${card.color}`} />
          </div>
          <p className="text-2xl font-display font-bold tracking-tight">{values[card.key]}</p>
        </motion.div>
      ))}
    </div>
  );
}
