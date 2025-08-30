import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import ChatInterface from './components/ChatInterface';
import { PortfolioOverview } from './components/PortfolioOverview';
import { PortfolioChart } from './components/PortfolioChart';
import { SavingsGoals } from './components/SavingsGoals';
import { UserProfile } from './components/UserProfile';
import { AddPortfolioForm } from './components/AddPortfolioForm';
import { EducationHub } from './components/EducationHub';
import { PortfolioItem, SavingsGoal, UserProfile as UserProfileType } from './types';
import { samplePortfolio, sampleGoals, sampleUserProfile } from './utils/sampleData';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddPortfolioForm, setShowAddPortfolioForm] = useState(false);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(samplePortfolio);
  const [goals, setGoals] = useState<SavingsGoal[]>(sampleGoals);
  const [userProfile, setUserProfile] = useState<UserProfileType>(sampleUserProfile);

  const handleAddPortfolioItem = (item: Omit<PortfolioItem, 'symbol'>) => {
    const newItem: PortfolioItem = {
      ...item,
      symbol: item.symbol || `ITEM${portfolio.length + 1}`
    };
    setPortfolio(prev => [...prev, newItem]);
    setShowAddPortfolioForm(false);
  };

  const handleAddGoal = (goalData: Omit<SavingsGoal, 'id'>) => {
    const newGoal: SavingsGoal = {
      ...goalData,
      id: Date.now().toString()
    };
    setGoals(prev => [...prev, newGoal]);
  };

  const handleUpdateGoalProgress = (goalId: string, amount: number) => {
    setGoals(prev => prev.map(goal => 
      goal.id === goalId 
        ? { ...goal, currentAmount: Math.max(0, goal.currentAmount + amount) }
        : goal
    ));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            portfolio={portfolio}
            goals={goals}
            userProfile={userProfile}
            onAddPortfolioItem={handleAddPortfolioItem}
            onAddGoal={handleAddGoal}
            onUpdateGoalProgress={handleUpdateGoalProgress}
            onUpdateProfile={setUserProfile}
          />
        );
      
      case 'chat':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Financial Assistant</h2>
              <p className="text-gray-600">Get personalized financial advice with emotional intelligence and voice interaction</p>
            </div>
            <div className="h-[600px]">
              <ChatInterface portfolio={portfolio} goals={goals} />
            </div>
            
            {/* Quick Actions */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">💡 Try Asking</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• "How's my portfolio doing?"</li>
                  <li>• "Should I diversify more?"</li>
                  <li>• "Explain compound interest"</li>
                </ul>
              </div>
              
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">🎯 Savings Help</h4>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• "Am I on track for my goals?"</li>
                  <li>• "How can I save more money?"</li>
                  <li>• "Emergency fund advice"</li>
                </ul>
              </div>
              
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">🔮 Predictions</h4>
                <ul className="text-sm text-purple-800 space-y-1">
                  <li>• "What are my spending trends?"</li>
                  <li>• "Investment recommendations"</li>
                  <li>• "Market outlook thoughts"</li>
                </ul>
              </div>
            </div>
          </div>
        );
      
      case 'portfolio':
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Investment Portfolio</h2>
                <p className="text-gray-600">Track and analyze your investments with real-time insights</p>
              </div>
              <button
                onClick={() => setShowAddPortfolioForm(true)}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Plus size={16} className="mr-2" />
                Add Investment
              </button>
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <PortfolioOverview portfolio={portfolio} onAddItem={handleAddPortfolioItem} />
              <PortfolioChart portfolio={portfolio} />
            </div>
          </div>
        );
      
      case 'goals':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Savings Goals</h2>
              <p className="text-gray-600">Set and track your financial objectives with intelligent progress monitoring</p>
            </div>
            <SavingsGoals 
              goals={goals} 
              onAddGoal={handleAddGoal} 
              onUpdateProgress={handleUpdateGoalProgress} 
            />
          </div>
        );
      
      case 'profile':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Financial Profile</h2>
              <p className="text-gray-600">Manage your financial preferences for personalized AI recommendations</p>
            </div>
            <UserProfile profile={userProfile} onUpdateProfile={setUserProfile} />
          </div>
        );

      case 'education':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Financial Education</h2>
              <p className="text-gray-600">Learn financial concepts in simple, understandable terms</p>
            </div>
            <EducationHub />
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {renderTabContent()}
      </main>

      {/* Add Portfolio Modal */}
      {showAddPortfolioForm && (
        <AddPortfolioForm
          onAdd={handleAddPortfolioItem}
          onCancel={() => setShowAddPortfolioForm(false)}
        />
      )}

      {/* AI Features Banner */}
      <div className="fixed bottom-6 left-6 max-w-xs">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg shadow-lg p-4">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <span className="text-2xl">🤖</span>
            </div>
            <div className="ml-3">
              <h4 className="text-sm font-medium">AI-Powered Features</h4>
              <ul className="text-xs opacity-90 mt-1 space-y-0.5">
                <li>✨ Emotion-aware responses</li>
                <li>🔮 Predictive insights</li>
                <li>🎤 Voice interaction</li>
                <li>🔍 Transparency mode</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Floating Widget */}
      <div className="fixed bottom-6 right-6 max-w-xs">
        <div className="bg-white rounded-lg shadow-lg p-4 border-l-4 border-green-500">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Quick Stats</h4>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">Portfolio Value:</span>
              <span className="font-semibold text-gray-900">
                ${portfolio.reduce((sum, item) => sum + (item.quantity * item.currentPrice), 0).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Active Goals:</span>
              <span className="font-semibold text-gray-900">{goals.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Monthly Balance:</span>
              <span className={`font-semibold ${userProfile.monthlyIncome - userProfile.monthlyExpenses >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${(userProfile.monthlyIncome - userProfile.monthlyExpenses).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;