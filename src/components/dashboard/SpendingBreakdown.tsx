import { useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useFinance } from "@/context/FinanceContext";

const COLORS = [
  "hsl(230,65%,52%)", "hsl(152,60%,40%)", "hsl(38,92%,50%)",
  "hsl(0,72%,51%)", "hsl(280,60%,55%)", "hsl(190,70%,45%)",
  "hsl(340,65%,50%)", "hsl(60,70%,45%)",
];

export default function SpendingBreakdown() {
  const { transactions } = useFinance();

  const data = useMemo(() => {
    const map: Record<string, number> = {};
    transactions.filter(t => t.type === "expense").forEach(t => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value: +value.toFixed(2) }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  return (
    <div className="rounded-xl bg-card border border-border p-5">
      <h3 className="text-base font-display font-semibold mb-4">Spending Breakdown</h3>
      {data.length === 0 ? (
        <p className="text-sm text-muted-foreground py-8 text-center">No expenses yet</p>
      ) : (
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie data={data} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={2} strokeWidth={0}>
                {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v: number) => [`$${v}`, ""]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-2 text-sm flex-1 min-w-0">
            {data.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="text-muted-foreground truncate">{d.name}</span>
                <span className="ml-auto font-medium">${d.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
