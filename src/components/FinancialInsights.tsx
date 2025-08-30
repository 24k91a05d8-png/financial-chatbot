import React from 'react';
import { TrendingUp, AlertTriangle, Lightbulb, Activity } from 'lucide-react';
import { FinancialInsight } from '../types';

interface FinancialInsightsProps {
  insights: FinancialInsight[];
}

export const FinancialInsights: React.FC<FinancialInsightsProps> = ({ insights }) => {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'prediction': return <TrendingUp size={20} />;
      case 'warning': return <AlertTriangle size={20} />;
      case 'recommendation': return <Lightbulb size={20} />;
      default: return <Activity size={20} />;
    }
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'prediction': return 'border-blue-200 bg-blue-50 text-blue-800';
      case 'warning': return 'border-orange-200 bg-orange-50 text-orange-800';
      case 'recommendation': return 'border-green-200 bg-green-50 text-green-800';
      default: return 'border-gray-200 bg-gray-50 text-gray-800';
    }
  };

  const getConfidenceBar = (confidence: number) => {
    const color = confidence >= 80 ? 'bg-green-500' : confidence >= 60 ? 'bg-yellow-500' : 'bg-red-500';
    return (
      <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
        <div
          className={`h-1.5 rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${confidence}%` }}
        ></div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <Activity className="mr-2 text-blue-600" size={20} />
        Financial Insights
      </h3>

      {insights.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Lightbulb className="text-blue-600" size={24} />
          </div>
          <p className="text-gray-500">No insights available</p>
          <p className="text-sm text-gray-400 mt-2">Add portfolio data or savings goals to get personalized insights</p>
        </div>
      ) : (
        <div className="space-y-4">
          {insights.map((insight, index) => (
            <div
              key={index}
              className={`border rounded-lg p-4 ${getInsightColor(insight.type)} transition-all duration-300 hover:shadow-md`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {getInsightIcon(insight.type)}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{insight.title}</h4>
                  <p className="text-sm mb-2">{insight.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider opacity-75">
                      {insight.category} • {insight.type}
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs">Confidence:</span>
                      <div className="w-16">
                        {getConfidenceBar(insight.confidence)}
                      </div>
                      <span className="text-xs font-medium">{insight.confidence}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2">💡 Transparency Mode</h4>
        <p className="text-sm text-blue-800">
          These insights are generated based on your portfolio allocation, savings progress, and established financial best practices. 
          Recommendations consider risk factors, timeline constraints, and market conditions to provide personalized advice.
        </p>
      </div>
    </div>
  );
};