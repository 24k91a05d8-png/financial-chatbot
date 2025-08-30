import { PortfolioItem, SavingsGoal, FinancialInsight, UserProfile } from '../types';

export const calculatePortfolioValue = (portfolio: PortfolioItem[]): number => {
  return portfolio.reduce((total, item) => total + (item.quantity * item.currentPrice), 0);
};

export const calculatePortfolioGainLoss = (portfolio: PortfolioItem[]): number => {
  const currentValue = calculatePortfolioValue(portfolio);
  const purchaseValue = portfolio.reduce((total, item) => total + (item.quantity * item.purchasePrice), 0);
  return currentValue - purchaseValue;
};

export const calculateSavingsProgress = (goal: SavingsGoal): number => {
  return Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
};

export const generateFinancialInsights = (
  portfolio: PortfolioItem[], 
  goals: SavingsGoal[], 
  profile: UserProfile
): FinancialInsight[] => {
  const insights: FinancialInsight[] = [];
  
  // Portfolio diversification check
  const stockCount = portfolio.filter(item => item.type === 'stock').length;
  const cryptoCount = portfolio.filter(item => item.type === 'crypto').length;
  
  if (cryptoCount / portfolio.length > 0.3) {
    insights.push({
      type: 'warning',
      title: 'High Crypto Exposure',
      description: 'Consider reducing cryptocurrency allocation to below 30% for better risk management.',
      confidence: 85,
      category: 'investment'
    });
  }

  // Savings goal progress
  const urgentGoals = goals.filter(goal => {
    const daysUntilTarget = Math.ceil((new Date(goal.targetDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    const progressRate = goal.currentAmount / goal.targetAmount;
    return daysUntilTarget < 365 && progressRate < 0.5;
  });

  if (urgentGoals.length > 0) {
    insights.push({
      type: 'recommendation',
      title: 'Accelerate Savings',
      description: `You have ${urgentGoals.length} goal(s) that need faster progress to meet their deadlines.`,
      confidence: 90,
      category: 'savings'
    });
  }

  // Emergency fund check
  const emergencyGoals = goals.filter(goal => goal.category === 'emergency');
  if (emergencyGoals.length === 0) {
    insights.push({
      type: 'recommendation',
      title: 'Build Emergency Fund',
      description: 'Consider setting up an emergency fund covering 3-6 months of expenses.',
      confidence: 95,
      category: 'savings'
    });
  }

  return insights;
};

export const detectEmotionalState = (text: string): 'neutral' | 'stressed' | 'excited' | 'confused' => {
  const stressWords = ['worried', 'anxious', 'scared', 'panic', 'crisis', 'urgent', 'help', 'lost'];
  const excitedWords = ['great', 'amazing', 'excited', 'fantastic', 'awesome', 'profit', 'gains'];
  const confusedWords = ['confused', 'understand', 'explain', 'what', 'how', 'why', 'unclear'];

  const lowerText = text.toLowerCase();
  
  if (stressWords.some(word => lowerText.includes(word))) return 'stressed';
  if (excitedWords.some(word => lowerText.includes(word))) return 'excited';
  if (confusedWords.some(word => lowerText.includes(word))) return 'confused';
  
  return 'neutral';
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

export const formatPercentage = (value: number): string => {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
};