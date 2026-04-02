import { useMemo } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useFinance } from "@/context/FinanceContext";

export default function BalanceTrendChart() {
  const { transactions } = useFinance();

  const data = useMemo(() => {
    const monthly: Record<string, { income: number; expense: number }> = {};
    transactions.forEach(t => {
      const key = t.date.substring(0, 7); // YYYY-MM
      if (!monthly[key]) monthly[key] = { income: 0, expense: 0 };
      if (t.type === "income") monthly[key].income += t.amount;
      else monthly[key].expense += t.amount;
    });
    const sorted = Object.entries(monthly).sort(([a], [b]) => a.localeCompare(b));
    let runningBalance = 0;
    return sorted.map(([month, v]) => {
      runningBalance += v.income - v.expense;
      const label = new Date(month + "-01").toLocaleDateString("en-US", { month: "short", year: "2-digit" });
      return { month: label, income: v.income, expense: v.expense, balance: runningBalance };
    });
  }, [transactions]);

  return (
    <div className="rounded-xl bg-card border border-border p-5">
      <h3 className="text-base font-display font-semibold mb-4">Balance Trend</h3>
      {data.length === 0 ? (
        <p className="text-sm text-muted-foreground py-8 text-center">No data available</p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(230,65%,52%)" stopOpacity={0.25} />
                <stop offset="95%" stopColor="hsl(230,65%,52%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220,10%,46%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(220,10%,46%)" />
            <Tooltip
              contentStyle={{ borderRadius: 8, border: "1px solid hsl(220,13%,91%)", fontSize: 13 }}
              formatter={(value: number) => [`$${value.toFixed(0)}`, ""]}
            />
            <Area type="monotone" dataKey="balance" stroke="hsl(230,65%,52%)" fill="url(#balGrad)" strokeWidth={2.5} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
