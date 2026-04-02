import React, { createContext, useContext, useState, useMemo, useCallback } from "react";
import {
  Transaction,
  UserRole,
  initialTransactions,
  TransactionCategory,
  TransactionType,
} from "@/data/mockData";

interface Filters {
  search: string;
  type: TransactionType | "all";
  category: TransactionCategory | "all";
  sortBy: "date" | "amount";
  sortOrder: "asc" | "desc";
}

interface FinanceContextType {
  transactions: Transaction[];
  role: UserRole;
  setRole: (role: UserRole) => void;
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  filteredTransactions: Transaction[];
  addTransaction: (t: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  editTransaction: (id: string, t: Omit<Transaction, "id">) => void;
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
}

const FinanceContext = createContext<FinanceContextType | null>(null);

export const useFinance = () => {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error("useFinance must be used within FinanceProvider");
  return ctx;
};

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem("finance-transactions");
    return saved ? JSON.parse(saved) : initialTransactions;
  });
  const [role, setRole] = useState<UserRole>("admin");
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("finance-dark") === "true";
  });
  const [filters, setFilters] = useState<Filters>({
    search: "",
    type: "all",
    category: "all",
    sortBy: "date",
    sortOrder: "desc",
  });

  const persist = (txns: Transaction[]) => {
    setTransactions(txns);
    localStorage.setItem("finance-transactions", JSON.stringify(txns));
  };

  const addTransaction = useCallback((t: Omit<Transaction, "id">) => {
    setTransactions(prev => {
      const next = [{ ...t, id: Math.random().toString(36).substring(2, 10) }, ...prev];
      localStorage.setItem("finance-transactions", JSON.stringify(next));
      return next;
    });
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => {
      const next = prev.filter(t => t.id !== id);
      localStorage.setItem("finance-transactions", JSON.stringify(next));
      return next;
    });
  }, []);

  const editTransaction = useCallback((id: string, data: Omit<Transaction, "id">) => {
    setTransactions(prev => {
      const next = prev.map(t => t.id === id ? { ...data, id } : t);
      localStorage.setItem("finance-transactions", JSON.stringify(next));
      return next;
    });
  }, []);

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(t =>
        t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      );
    }
    if (filters.type !== "all") result = result.filter(t => t.type === filters.type);
    if (filters.category !== "all") result = result.filter(t => t.category === filters.category);
    result.sort((a, b) => {
      const mul = filters.sortOrder === "asc" ? 1 : -1;
      if (filters.sortBy === "date") return mul * (new Date(a.date).getTime() - new Date(b.date).getTime());
      return mul * (a.amount - b.amount);
    });
    return result;
  }, [transactions, filters]);

  const totalIncome = useMemo(() => transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0), [transactions]);
  const totalExpenses = useMemo(() => transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0), [transactions]);
  const balance = totalIncome - totalExpenses;

  return (
    <FinanceContext.Provider value={{
      transactions, role, setRole, filters, setFilters,
      filteredTransactions, addTransaction, deleteTransaction, editTransaction,
      totalIncome, totalExpenses, balance, darkMode, setDarkMode,
    }}>
      {children}
    </FinanceContext.Provider>
  );
};
