// Local browser storage using localStorage
// All data is stored on the device and works offline

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  date: string;
  category: string;
  type: 'income' | 'expense';
  paymentMode: 'online' | 'cash';
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  createdAt: string;
}

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  billingDate: number; // day of month
  cycle: 'monthly' | 'yearly';
  isActive: boolean;
}

export interface Settings {
  monthlyLimit: number;
}

// Storage keys
const STORAGE_KEYS = {
  TRANSACTIONS: 'financeTracker_transactions',
  GOALS: 'financeTracker_goals',
  SUBSCRIPTIONS: 'financeTracker_subscriptions',
  SETTINGS: 'financeTracker_settings',
};

// Helper functions for localStorage
function getFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    if (item === null) {
      return defaultValue;
    }
    return JSON.parse(item);
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error);
    return defaultValue;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
  }
}

// Transactions
export async function getTransactions(): Promise<Transaction[]> {
  return getFromStorage<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, []);
}

export async function saveTransactions(transactions: Transaction[]): Promise<void> {
  saveToStorage(STORAGE_KEYS.TRANSACTIONS, transactions);
}

// Goals
export async function getGoals(): Promise<Goal[]> {
  return getFromStorage<Goal[]>(STORAGE_KEYS.GOALS, []);
}

export async function saveGoals(goals: Goal[]): Promise<void> {
  saveToStorage(STORAGE_KEYS.GOALS, goals);
}

// Subscriptions
export async function getSubscriptions(): Promise<Subscription[]> {
  return getFromStorage<Subscription[]>(STORAGE_KEYS.SUBSCRIPTIONS, []);
}

export async function saveSubscriptions(subscriptions: Subscription[]): Promise<void> {
  saveToStorage(STORAGE_KEYS.SUBSCRIPTIONS, subscriptions);
}

// Settings
export async function getSettings(): Promise<Settings> {
  return getFromStorage<Settings>(STORAGE_KEYS.SETTINGS, { monthlyLimit: 50000 });
}

export async function saveSettings(settings: Settings): Promise<void> {
  saveToStorage(STORAGE_KEYS.SETTINGS, settings);
}

// Reset all data
export async function resetAllData(): Promise<void> {
  try {
    localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);
    localStorage.removeItem(STORAGE_KEYS.GOALS);
    localStorage.removeItem(STORAGE_KEYS.SUBSCRIPTIONS);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
  } catch (error) {
    console.error('Error resetting data:', error);
  }
}