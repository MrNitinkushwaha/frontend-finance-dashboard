import { Moon, Sun, Shield, Eye } from "lucide-react";
import { useFinance } from "@/context/FinanceContext";
import { UserRole } from "@/data/mockData";

export default function DashboardHeader() {
  const { role, setRole, darkMode, setDarkMode } = useFinance();

  const toggleDark = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem("finance-dark", String(next));
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-display font-bold tracking-tight">Finance Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your income, expenses and financial health</p>
      </div>
      <div className="flex items-center gap-2">
        {/* Role switcher */}
        <div className="flex items-center rounded-lg bg-secondary p-0.5 text-sm">
          {(["admin", "viewer"] as UserRole[]).map(r => (
            <button key={r} onClick={() => setRole(r)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-all ${role === r ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {r === "admin" ? <Shield className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>
        {/* Dark mode */}
        <button onClick={toggleDark}
          className="p-2 rounded-lg bg-secondary hover:bg-muted transition" aria-label="Toggle dark mode">
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
