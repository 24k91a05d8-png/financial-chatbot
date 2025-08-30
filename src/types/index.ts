export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  emotion?: 'neutral' | 'stressed' | 'excited' | 'confused';
}

export interface PortfolioItem {
  symbol: string;
  name: string;
  quantity: number;
  currentPrice: number;
  purchasePrice: number;
  type: 'stock' | 'crypto';
}

export interface SavingsGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  category: 'emergency' | 'vacation' | 'house' | 'retirement' | 'other';
}

export interface FinancialInsight {
  type: 'prediction' | 'recommendation' | 'warning';
  title: string;
  description: string;
  confidence: number;
  category: 'spending' | 'investment' | 'savings' | 'debt';
}

export interface UserProfile {
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
  monthlyIncome: number;
  monthlyExpenses: number;
  financialGoals: string[];
}