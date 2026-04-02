import { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useFinance } from "@/context/FinanceContext";

export default function IncomeExpenseChart() {
  const { transactions } = useFinance();

  const data = useMemo(() => {
    const monthly: Record<string, { income: number; expense: number }> = {};
    transactions.forEach(t => {
      const key = t.date.substring(0, 7);
      if (!monthly[key]) monthly[key] = { income: 0, expense: 0 };
      if (t.type === "income") monthly[key].income += t.amount;
      else monthly[key].expense += t.amount;
    });
    return Object.entries(monthly)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, v]) => ({
        month: new Date(month + "-01").toLocaleDateString("en-US", { month: "short" }),
        Income: +v.income.toFixed(0),
        Expenses: +v.expense.toFixed(0),
      }));
  }, [transactions]);

  return (
    <div className="rounded-xl bg-card border border-border p-5">
      <h3 className="text-base font-display font-semibold mb-4">Income vs Expenses</h3>
      {data.length === 0 ? (
        <p className="text-sm text-muted-foreground py-8 text-center">No data available</p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220,10%,46%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(220,10%,46%)" />
            <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(220,13%,91%)", fontSize: 13 }} />
            <Legend wrapperStyle={{ fontSize: 13 }} />
            <Bar dataKey="Income" fill="hsl(152,60%,40%)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Expenses" fill="hsl(0,72%,51%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
