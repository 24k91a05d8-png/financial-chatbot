import { PortfolioItem, SavingsGoal, UserProfile, FinancialInsight } from '../types';

export const samplePortfolio: PortfolioItem[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    quantity: 10,
    currentPrice: 175.50,
    purchasePrice: 150.00,
    type: 'stock'
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    quantity: 5,
    currentPrice: 142.80,
    purchasePrice: 120.00,
    type: 'stock'
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    quantity: 8,
    currentPrice: 378.90,
    purchasePrice: 350.00,
    type: 'stock'
  },
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    quantity: 0.5,
    currentPrice: 45000,
    purchasePrice: 40000,
    type: 'crypto'
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    quantity: 2,
    currentPrice: 3200,
    purchasePrice: 2800,
    type: 'crypto'
  }
];

export const sampleGoals: SavingsGoal[] = [
  {
    id: '1',
    title: 'Emergency Fund',
    targetAmount: 15000,
    currentAmount: 9500,
    targetDate: '2025-12-31',
    category: 'emergency'
  },
  {
    id: '2',
    title: 'Japan Vacation',
    targetAmount: 6000,
    currentAmount: 3200,
    targetDate: '2025-10-15',
    category: 'vacation'
  },
  {
    id: '3',
    title: 'House Down Payment',
    targetAmount: 80000,
    currentAmount: 25000,
    targetDate: '2027-06-01',
    category: 'house'
  },
  {
    id: '4',
    title: 'Retirement Boost',
    targetAmount: 50000,
    currentAmount: 12000,
    targetDate: '2030-01-01',
    category: 'retirement'
  }
];

export const sampleUserProfile: UserProfile = {
  riskTolerance: 'moderate',
  monthlyIncome: 7500,
  monthlyExpenses: 4800,
  financialGoals: [
    'Build 6-month emergency fund',
    'Max out 401k contributions', 
    'Save for house down payment',
    'Diversify investment portfolio',
    'Plan for early retirement'
  ]
};

export const financialEducationTopics = [
  {
    topic: 'Compound Interest',
    description: 'Learn how your money can grow exponentially over time',
    example: 'A $1,000 investment at 7% annual interest becomes $1,967 in 10 years!'
  },
  {
    topic: 'Dollar-Cost Averaging',
    description: 'Reduce investment risk by investing fixed amounts regularly',
    example: 'Investing $500 monthly regardless of market conditions smooths out volatility'
  },
  {
    topic: 'Asset Allocation',
    description: 'Balance your portfolio across different investment types',
    example: 'A typical balanced portfolio: 60% stocks, 30% bonds, 10% alternatives'
  },
  {
    topic: 'Emergency Fund',
    description: 'Build a financial safety net for unexpected expenses',
    example: 'Aim for 3-6 months of living expenses in a high-yield savings account'
  }
];