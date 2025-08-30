import { Message, PortfolioItem, SavingsGoal } from '../types';

interface ResponseContext {
  portfolio: PortfolioItem[];
  goals: SavingsGoal[];
  recentMessages: Message[];
}

export const generateAIResponse = async (
  message: string, 
  emotion: string,
  context: ResponseContext
): Promise<string> => {
  // Simulate AI response generation based on context and emotion
  const responses = getContextualResponses(message.toLowerCase(), emotion, context);
  
  // Add slight delay to simulate AI processing
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
  
  return responses[Math.floor(Math.random() * responses.length)];
};

const getContextualResponses = (
  message: string, 
  emotion: string, 
  context: ResponseContext
): string[] => {
  
  // Financial education responses
  if (message.includes('compound interest') || message.includes('compound')) {
    return [
      "Compound interest is like a snowball rolling downhill - it starts small but grows exponentially! When you earn interest on both your initial investment AND the previously earned interest, your money grows faster over time. For example, $1,000 at 7% annual interest becomes $1,967 in 10 years. Einstein allegedly called it 'the eighth wonder of the world' - those who understand it earn it, those who don't pay it! 💡"
    ];
  }

  if (message.includes('diversification') || message.includes('diversify')) {
    return [
      "Diversification is your financial safety net! Think of it as not putting all your eggs in one basket. By spreading investments across different asset classes (stocks, bonds, real estate), sectors, and even countries, you reduce the risk of losing everything if one investment performs poorly. A well-diversified portfolio typically includes 60-70% stocks, 20-30% bonds, and 5-10% alternatives. 📊"
    ];
  }

  if (message.includes('emergency fund')) {
    return [
      "An emergency fund is your financial peace of mind! It's money set aside for unexpected expenses like job loss, medical bills, or car repairs. Aim for 3-6 months of living expenses in a high-yield savings account. Start small - even $500 can help with minor emergencies. Build it gradually by saving $50-100 monthly. This fund prevents you from going into debt when life throws curveballs! 🛡️"
    ];
  }

  // Portfolio-specific responses
  if (message.includes('portfolio') || message.includes('investment')) {
    const totalValue = context.portfolio.reduce((sum, item) => sum + (item.quantity * item.currentPrice), 0);
    const gainLoss = context.portfolio.reduce((sum, item) => sum + (item.quantity * (item.currentPrice - item.purchasePrice)), 0);
    
    if (totalValue > 0) {
      const performance = gainLoss >= 0 ? 'performing well' : 'experiencing some losses';
      return [
        `Your portfolio is currently valued at $${totalValue.toFixed(2)} and is ${performance}. ${gainLoss >= 0 ? 'Great job staying invested!' : 'Remember, markets fluctuate - stay focused on your long-term goals.'} Would you like me to analyze your asset allocation or suggest any rebalancing strategies?`
      ];
    }
  }

  // Savings goal responses
  if (message.includes('savings') || message.includes('goal')) {
    if (context.goals.length > 0) {
      const totalGoals = context.goals.length;
      const completedGoals = context.goals.filter(goal => goal.currentAmount >= goal.targetAmount).length;
      return [
        `You have ${totalGoals} savings goals, with ${completedGoals} completed! ${completedGoals > 0 ? 'Congratulations on your progress!' : 'Stay consistent with your savings plan.'} Breaking large goals into smaller monthly targets makes them more achievable. Would you like help creating a savings strategy?`
      ];
    }
  }

  // Emotion-based responses
  if (emotion === 'stressed') {
    return [
      "I understand money concerns can be overwhelming. Take a deep breath - we'll work through this together. Financial stress is normal, and taking small, consistent steps is better than making dramatic changes when anxious. What specific aspect is worrying you most? Let's tackle it one piece at a time. 🤗",
      "Financial stress affects many people, and you're not alone in feeling this way. The fact that you're reaching out shows you're taking positive steps. Let's focus on what you can control today - small actions often lead to big improvements over time. What would help you feel more confident about your finances? 💙"
    ];
  }

  if (emotion === 'excited') {
    return [
      "I love your enthusiasm! Financial success is exciting, and positive momentum is powerful. Let's channel that energy into smart decisions that will compound over time. What's got you feeling optimistic about your finances? 🎉",
      "Your excitement is contagious! When we feel good about our financial progress, we're more likely to stick with good habits. This positive mindset is a huge asset. How can we build on this momentum? ⚡"
    ];
  }

  if (emotion === 'confused') {
    return [
      "No worries - finance can seem complex, but I'm here to break it down in simple terms. There's no such thing as a silly question when it comes to money. Let me explain this clearly and feel free to ask for clarification on anything. 🤔",
      "I totally understand the confusion - the financial world loves its jargon! Let me translate this into plain English. Think of me as your financial interpreter, making sure everything makes sense before we move forward. What part would you like me to explain differently? 📚"
    ];
  }

  // Default responses based on common financial topics
  if (message.includes('budget') || message.includes('spending')) {
    return [
      "Creating a budget is like giving your money a roadmap! The 50/30/20 rule is a great starting point: 50% for needs (rent, groceries), 30% for wants (dining out, entertainment), and 20% for savings and debt repayment. Track your spending for a week to see where your money actually goes - you might be surprised! 📝",
      "Budgeting doesn't have to be restrictive - think of it as intentional spending! Start by categorizing your expenses and identifying areas where small changes can make a big impact. Even saving $5 a day adds up to $1,825 annually. What's your biggest spending category you'd like to optimize? 💰"
    ];
  }

  if (message.includes('debt') || message.includes('loan')) {
    return [
      "Debt can feel overwhelming, but having a clear payoff strategy makes all the difference! Consider the debt avalanche method (pay minimums on all debts, extra on highest interest rate) or debt snowball (smallest balance first for psychological wins). Both work - choose what motivates you most! 🎯",
      "Managing debt is about finding the right balance between aggressive payoff and maintaining your quality of life. List all your debts with balances and interest rates - this visibility alone is powerful. Which debt bothers you most? Let's create a plan to tackle it! ⚡"
    ];
  }

  // Default helpful responses
  return [
    "I'm here to help with any financial questions or concerns you have. Whether it's budgeting, investing, saving for goals, or understanding financial concepts, we can work through it together. What's on your mind today? 💬",
    "Financial wellness is a journey, not a destination. Every small step you take today builds toward a more secure financial future. I'm here to provide personalized guidance based on your unique situation. How can I support your financial goals? 🌟",
    "Great question! Financial literacy is one of the most valuable skills you can develop. I'm designed to break down complex concepts into actionable advice tailored to your situation. What aspect of your finances would you like to explore? 📈"
  ];
};

export const explainFinancialTerm = (term: string): string => {
  const definitions: Record<string, string> = {
    'compound interest': 'Interest earned on both the initial principal and previously earned interest. Think of it as your money making money, which then makes more money!',
    'diversification': 'Spreading investments across different types of assets to reduce risk. Like having multiple income streams instead of relying on just one job.',
    'asset allocation': 'How you divide your investment portfolio among different asset categories like stocks, bonds, and cash. It\'s your investment recipe.',
    'bull market': 'A period when stock prices are rising and investor confidence is high. Think of a bull charging upward with its horns.',
    'bear market': 'A period when stock prices fall by 20% or more from recent highs. Bears swipe downward with their claws.',
    'roi': 'Return on Investment - a measure of how much profit you made relative to what you invested. If you invest $100 and get back $110, your ROI is 10%.',
    'etf': 'Exchange-Traded Fund - a collection of stocks or bonds that trades like a single stock. It\'s like buying a sampler pack instead of individual items.',
    'roth ira': 'A retirement account where you pay taxes upfront but withdrawals in retirement are tax-free. You\'re paying taxes now to avoid them later.',
    'traditional ira': 'A retirement account where contributions may be tax-deductible now, but you pay taxes when you withdraw in retirement.',
    '401k': 'An employer-sponsored retirement plan where you contribute pre-tax money. Many employers match contributions - it\'s free money!'
  };

  return definitions[term.toLowerCase()] || `I'd be happy to explain "${term}" in simple terms. Could you provide a bit more context about what specifically you'd like to understand about it?`;
};