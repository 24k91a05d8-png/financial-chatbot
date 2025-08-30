import React, { useState } from 'react';
import { User, Settings, Target, Shield } from 'lucide-react';
import { UserProfile as UserProfileType } from '../types';
import { formatCurrency } from '../utils/financialAnalysis';

interface UserProfileProps {
  profile: UserProfileType;
  onUpdateProfile: (profile: UserProfileType) => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ profile, onUpdateProfile }) => {
  // Add null/undefined checks
  if (!profile) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-center">
          <p className="text-gray-500">Loading profile...</p>
        </div>
      </div>
    );
  }

  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(profile);

  const handleSave = () => {
    onUpdateProfile(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'conservative': return 'text-green-600 bg-green-100';
      case 'moderate': return 'text-yellow-600 bg-yellow-100';
      case 'aggressive': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const monthlyBalance = profile.monthlyIncome - profile.monthlyExpenses;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <User className="mr-2 text-blue-600" size={20} />
          Financial Profile
        </h3>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="flex items-center px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
        >
          <Settings size={16} className="mr-1" />
          {isEditing ? 'Cancel' : 'Edit'}
        </button>
      </div>

      {isEditing ? (
        <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Risk Tolerance</label>
            <select
              value={editedProfile.riskTolerance}
              onChange={(e) => setEditedProfile(prev => ({ ...prev, riskTolerance: e.target.value as any }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="conservative">Conservative - Stability over growth</option>
              <option value="moderate">Moderate - Balanced approach</option>
              <option value="aggressive">Aggressive - Growth over stability</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Income</label>
              <input
                type="number"
                value={editedProfile.monthlyIncome}
                onChange={(e) => setEditedProfile(prev => ({ ...prev, monthlyIncome: parseFloat(e.target.value) || 0 }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="5000"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Expenses</label>
              <input
                type="number"
                value={editedProfile.monthlyExpenses}
                onChange={(e) => setEditedProfile(prev => ({ ...prev, monthlyExpenses: parseFloat(e.target.value) || 0 }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="3500"
                min="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Financial Goals</label>
            <textarea
              value={editedProfile.financialGoals.join(', ')}
              onChange={(e) => setEditedProfile(prev => ({ 
                ...prev, 
                financialGoals: e.target.value.split(',').map(goal => goal.trim()).filter(goal => goal.length > 0)
              }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Retire early, Buy a house, Build emergency fund"
              rows={3}
            />
            <p className="text-xs text-gray-500 mt-1">Separate goals with commas</p>
          </div>

          <div className="flex space-x-3">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-6">
          {/* Risk Profile */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <Shield className="mr-3 text-gray-600" size={20} />
              <div>
                <p className="text-sm font-medium text-gray-700">Risk Tolerance</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(profile.riskTolerance)}`}>
                  {profile.riskTolerance.charAt(0).toUpperCase() + profile.riskTolerance.slice(1)}
                </span>
              </div>
            </div>
          </div>

          {/* Income & Expenses */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm font-medium text-green-700">Monthly Income</p>
              <p className="text-xl font-bold text-green-900">{formatCurrency(profile.monthlyIncome)}</p>
            </div>

            <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
              <p className="text-sm font-medium text-red-700">Monthly Expenses</p>
              <p className="text-xl font-bold text-red-900">{formatCurrency(profile.monthlyExpenses)}</p>
            </div>

            <div className={`text-center p-4 rounded-lg border ${monthlyBalance >= 0 ? 'bg-blue-50 border-blue-200' : 'bg-orange-50 border-orange-200'}`}>
              <p className={`text-sm font-medium ${monthlyBalance >= 0 ? 'text-blue-700' : 'text-orange-700'}`}>Net Balance</p>
              <p className={`text-xl font-bold ${monthlyBalance >= 0 ? 'text-blue-900' : 'text-orange-900'}`}>
                {formatCurrency(Math.abs(monthlyBalance))}
              </p>
            </div>
          </div>

          {/* Financial Goals */}
          <div>
            <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
              <Target className="mr-2 text-blue-600" size={18} />
              Financial Goals
            </h4>
            {profile.financialGoals.length === 0 ? (
              <p className="text-gray-500 italic">No financial goals set</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {profile.financialGoals.map((goal, index) => (
                  <div key={index} className="flex items-center p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <span className="mr-2">🎯</span>
                    <span className="text-sm text-blue-900">{goal}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Monthly Balance Indicator */}
          {monthlyBalance < 0 && (
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-center">
                <span className="text-orange-500 mr-2">⚠️</span>
                <p className="text-sm text-orange-800">
                  Your monthly expenses exceed your income by {formatCurrency(Math.abs(monthlyBalance))}. 
                  Consider reviewing your budget or finding ways to increase income.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};