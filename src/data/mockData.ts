export type TransactionCategory = 
  | "Food & Dining"
  | "Shopping"
  | "Transportation"
  | "Entertainment"
  | "Bills & Utilities"
  | "Health"
  | "Salary"
  | "Freelance"
  | "Investment"
  | "Other";

export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: TransactionCategory;
  type: TransactionType;
}

export type UserRole = "admin" | "viewer";

export const categories: TransactionCategory[] = [
  "Food & Dining", "Shopping", "Transportation", "Entertainment",
  "Bills & Utilities", "Health", "Salary", "Freelance", "Investment", "Other",
];

export const incomeCategories: TransactionCategory[] = ["Salary", "Freelance", "Investment", "Other"];
export const expenseCategories: TransactionCategory[] = [
  "Food & Dining", "Shopping", "Transportation", "Entertainment",
  "Bills & Utilities", "Health", "Other",
];

const generateId = () => Math.random().toString(36).substring(2, 10);

export const initialTransactions: Transaction[] = [
  { id: generateId(), date: "2025-04-01", description: "Monthly Salary", amount: 5200, category: "Salary", type: "income" },
  { id: generateId(), date: "2025-04-02", description: "Grocery Store", amount: 87.50, category: "Food & Dining", type: "expense" },
  { id: generateId(), date: "2025-04-03", description: "Electric Bill", amount: 142.00, category: "Bills & Utilities", type: "expense" },
  { id: generateId(), date: "2025-04-04", description: "Freelance Project", amount: 1500, category: "Freelance", type: "income" },
  { id: generateId(), date: "2025-04-05", description: "Gas Station", amount: 55.30, category: "Transportation", type: "expense" },
  { id: generateId(), date: "2025-04-06", description: "Movie Tickets", amount: 32.00, category: "Entertainment", type: "expense" },
  { id: generateId(), date: "2025-04-07", description: "Online Shopping", amount: 199.99, category: "Shopping", type: "expense" },
  { id: generateId(), date: "2025-04-08", description: "Gym Membership", amount: 45.00, category: "Health", type: "expense" },
  { id: generateId(), date: "2025-04-09", description: "Dividend Income", amount: 320, category: "Investment", type: "income" },
  { id: generateId(), date: "2025-04-10", description: "Restaurant Dinner", amount: 68.75, category: "Food & Dining", type: "expense" },
  { id: generateId(), date: "2025-04-11", description: "Internet Bill", amount: 79.99, category: "Bills & Utilities", type: "expense" },
  { id: generateId(), date: "2025-04-12", description: "Uber Ride", amount: 24.50, category: "Transportation", type: "expense" },
  { id: generateId(), date: "2025-04-14", description: "Clothing Store", amount: 156.00, category: "Shopping", type: "expense" },
  { id: generateId(), date: "2025-04-15", description: "Freelance Design Work", amount: 800, category: "Freelance", type: "income" },
  { id: generateId(), date: "2025-04-16", description: "Pharmacy", amount: 33.25, category: "Health", type: "expense" },
  { id: generateId(), date: "2025-04-17", description: "Coffee Shop", amount: 12.80, category: "Food & Dining", type: "expense" },
  { id: generateId(), date: "2025-04-18", description: "Streaming Service", amount: 15.99, category: "Entertainment", type: "expense" },
  { id: generateId(), date: "2025-04-20", description: "Water Bill", amount: 48.00, category: "Bills & Utilities", type: "expense" },
  { id: generateId(), date: "2025-04-22", description: "Book Purchase", amount: 27.99, category: "Shopping", type: "expense" },
  { id: generateId(), date: "2025-04-25", description: "Concert Tickets", amount: 120.00, category: "Entertainment", type: "expense" },
  // March data for comparison
  { id: generateId(), date: "2025-03-01", description: "Monthly Salary", amount: 5200, category: "Salary", type: "income" },
  { id: generateId(), date: "2025-03-05", description: "Grocery Store", amount: 95.20, category: "Food & Dining", type: "expense" },
  { id: generateId(), date: "2025-03-08", description: "Electric Bill", amount: 155.00, category: "Bills & Utilities", type: "expense" },
  { id: generateId(), date: "2025-03-10", description: "Freelance Project", amount: 1200, category: "Freelance", type: "income" },
  { id: generateId(), date: "2025-03-12", description: "Gas Station", amount: 48.60, category: "Transportation", type: "expense" },
  { id: generateId(), date: "2025-03-15", description: "Online Shopping", amount: 230.00, category: "Shopping", type: "expense" },
  { id: generateId(), date: "2025-03-18", description: "Gym Membership", amount: 45.00, category: "Health", type: "expense" },
  { id: generateId(), date: "2025-03-20", description: "Restaurant", amount: 52.00, category: "Food & Dining", type: "expense" },
  { id: generateId(), date: "2025-03-25", description: "Dividend", amount: 280, category: "Investment", type: "income" },
  { id: generateId(), date: "2025-03-28", description: "Phone Bill", amount: 85.00, category: "Bills & Utilities", type: "expense" },
  // February
  { id: generateId(), date: "2025-02-01", description: "Monthly Salary", amount: 5200, category: "Salary", type: "income" },
  { id: generateId(), date: "2025-02-10", description: "Freelance Work", amount: 900, category: "Freelance", type: "income" },
  { id: generateId(), date: "2025-02-05", description: "Groceries", amount: 110.00, category: "Food & Dining", type: "expense" },
  { id: generateId(), date: "2025-02-12", description: "Heating Bill", amount: 180.00, category: "Bills & Utilities", type: "expense" },
  { id: generateId(), date: "2025-02-15", description: "Shopping Mall", amount: 310.00, category: "Shopping", type: "expense" },
  { id: generateId(), date: "2025-02-20", description: "Movie Night", amount: 45.00, category: "Entertainment", type: "expense" },
  { id: generateId(), date: "2025-02-22", description: "Bus Pass", amount: 60.00, category: "Transportation", type: "expense" },
  // January
  { id: generateId(), date: "2025-01-01", description: "Monthly Salary", amount: 5200, category: "Salary", type: "income" },
  { id: generateId(), date: "2025-01-08", description: "New Year Shopping", amount: 450.00, category: "Shopping", type: "expense" },
  { id: generateId(), date: "2025-01-12", description: "Groceries", amount: 130.00, category: "Food & Dining", type: "expense" },
  { id: generateId(), date: "2025-01-15", description: "Electric Bill", amount: 165.00, category: "Bills & Utilities", type: "expense" },
  { id: generateId(), date: "2025-01-20", description: "Freelance", amount: 1100, category: "Freelance", type: "income" },
  { id: generateId(), date: "2025-01-25", description: "Dividend", amount: 250, category: "Investment", type: "income" },
];
