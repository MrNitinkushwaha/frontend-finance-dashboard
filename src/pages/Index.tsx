import { useEffect } from "react";
import { FinanceProvider, useFinance } from "@/context/FinanceContext";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import SummaryCards from "@/components/dashboard/SummaryCards";
import BalanceTrendChart from "@/components/dashboard/BalanceTrendChart";
import SpendingBreakdown from "@/components/dashboard/SpendingBreakdown";
import IncomeExpenseChart from "@/components/dashboard/IncomeExpenseChart";
import TransactionsTable from "@/components/dashboard/TransactionsTable";
import InsightsPanel from "@/components/dashboard/InsightsPanel";

function DashboardContent() {
  const { darkMode } = useFinance();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        <DashboardHeader />
        <SummaryCards />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
          <BalanceTrendChart />
          <SpendingBreakdown />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
          <IncomeExpenseChart />
          <InsightsPanel />
        </div>
        <div className="mt-4">
          <TransactionsTable />
        </div>
      </div>
    </div>
  );
}

export default function Index() {
  return (
    <FinanceProvider>
      <DashboardContent />
    </FinanceProvider>
  );
}
