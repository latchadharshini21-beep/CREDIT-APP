export type Role = "admin" | "user";
export type TransactionStatus = "success" | "failed" | "pending";
export type CardType = "Visa" | "Mastercard" | "Rupay";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
}

export interface CreditCard {
  id: string;
  userId: string;
  cardNumber: string;
  cardHolder: string;
  expiry: string;
  cardType: CardType;
  balance: number;
  limit: number;
  active: boolean;
}

export interface Transaction {
  id: string;
  userId: string;
  cardId: string;
  amount: number;
  description: string;
  status: TransactionStatus;
  date: string;
  time: string;
}

export const USERS: User[] = [
  { id: "1", name: "Admin User", email: "admin@credit.com", password: "admin123", role: "admin" },
  { id: "2", name: "John Smith", email: "user@credit.com", password: "user123", role: "user" },
];

export const CARDS: CreditCard[] = [
  { id: "1", userId: "2", cardNumber: "4111 1111 1111 1111", cardHolder: "John Smith", expiry: "12/27", cardType: "Visa", balance: 15000, limit: 50000, active: true },
  { id: "2", userId: "2", cardNumber: "5500 0000 0000 0004", cardHolder: "John Smith", expiry: "08/26", cardType: "Mastercard", balance: 8000, limit: 30000, active: true },
  { id: "3", userId: "2", cardNumber: "6011 1111 1111 1117", cardHolder: "John Smith", expiry: "03/25", cardType: "Rupay", balance: 2000, limit: 20000, active: false },
];

export const TRANSACTIONS: Transaction[] = [
  { id: "1", userId: "2", cardId: "1", amount: 1500, description: "Amazon Shopping", status: "success", date: "2024-12-01", time: "10:30 AM" },
  { id: "2", userId: "2", cardId: "1", amount: 500, description: "Zomato Order", status: "success", date: "2024-12-02", time: "01:15 PM" },
  { id: "3", userId: "2", cardId: "2", amount: 3000, description: "Flipkart Purchase", status: "failed", date: "2024-12-03", time: "03:45 PM" },
  { id: "4", userId: "2", cardId: "2", amount: 800, description: "Swiggy Order", status: "success", date: "2024-12-04", time: "07:20 PM" },
  { id: "5", userId: "2", cardId: "1", amount: 2500, description: "Netflix Subscription", status: "pending", date: "2024-12-05", time: "09:00 AM" },
];