import React from 'react';
import { PortfolioItem, SavingsGoal, UserProfile as UserProfileType } from '../types';
import { PortfolioOverview } from './PortfolioOverview';
import { PortfolioChart } from './PortfolioChart';
import { SavingsGoals } from './SavingsGoals';
import { FinancialInsights } from './FinancialInsights';
import { UserProfile } from './UserProfile';
import { generateFinancialInsights } from '../utils/financialAnalysis';

interface DashboardProps {
  portfolio: PortfolioItem[];
  goals: SavingsGoal[];
  userProfile: UserProfileType;
  onAddPortfolioItem: (item: Omit<PortfolioItem, 'id'>) => void;
  onAddGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  onUpdateGoalProgress: (goalId: string, amount: number) => void;
  onUpdateProfile: (profile: UserProfileType) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  portfolio,
  goals,
  userProfile,
  onAddPortfolioItem,
  onAddGoal,
  onUpdateGoalProgress,
  onUpdateProfile
}) => {
  const insights = generateFinancialInsights(portfolio, goals, userProfile);

  return (
    <div className="space-y-8">
      {/* Portfolio Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Portfolio Overview</h2>
          <PortfolioOverview portfolio={portfolio} onAddItem={onAddPortfolioItem} />
        </div>
        
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Performance Charts</h2>
          <PortfolioChart portfolio={portfolio} />
        </div>
      </div>

      {/* Goals and Profile Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Savings Goals</h2>
          <SavingsGoals 
            goals={goals} 
            onAddGoal={onAddGoal} 
            onUpdateProgress={onUpdateGoalProgress} 
          />
        </div>
        
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Profile</h2>
          <UserProfile profile={userProfile} onUpdateProfile={onUpdateProfile} />
        </div>
      </div>

      {/* Insights Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">AI Insights</h2>
        <FinancialInsights insights={insights} />
      </div>
    </div>
  );
};