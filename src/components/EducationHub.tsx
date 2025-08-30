import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronRight, Lightbulb } from 'lucide-react';
import { explainFinancialTerm } from '../utils/aiResponses';
import { financialEducationTopics } from '../utils/sampleData';

export const EducationHub: React.FC = () => {
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [explanation, setExplanation] = useState<string>('');

  const toggleTopic = (topic: string) => {
    const newExpanded = new Set(expandedTopics);
    if (newExpanded.has(topic)) {
      newExpanded.delete(topic);
    } else {
      newExpanded.add(topic);
    }
    setExpandedTopics(newExpanded);
  };

  const handleSearchExplanation = () => {
    if (searchTerm.trim()) {
      const result = explainFinancialTerm(searchTerm);
      setExplanation(result);
    }
  };

  const quickTerms = [
    'Compound Interest', 'Diversification', 'Asset Allocation', 'ROI', 'ETF',
    'Roth IRA', 'Traditional IRA', '401k', 'Bull Market', 'Bear Market'
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <BookOpen className="mr-2 text-blue-600" size={20} />
          Financial Education Hub
        </h3>

        {/* Term Search */}
        <div className="mb-6">
          <div className="flex space-x-2 mb-3">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearchExplanation()}
              placeholder="Enter any financial term to get a simple explanation..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleSearchExplanation}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Explain
            </button>
          </div>

          {/* Quick Terms */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-sm text-gray-600 mr-2">Quick search:</span>
            {quickTerms.map((term) => (
              <button
                key={term}
                onClick={() => {
                  setSearchTerm(term);
                  setExplanation(explainFinancialTerm(term));
                }}
                className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full hover:bg-blue-100 hover:text-blue-700 transition-colors"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Explanation Result */}
          {explanation && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <Lightbulb className="text-blue-600 mt-1 mr-3 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-2">{searchTerm}</h4>
                  <p className="text-blue-800 text-sm leading-relaxed">{explanation}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Educational Topics */}
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-900">Learn Financial Concepts</h4>
          {financialEducationTopics.map((item, index) => (
            <div key={index} className="border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleTopic(item.topic)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-gray-900">{item.topic}</span>
                {expandedTopics.has(item.topic) ? 
                  <ChevronDown size={20} className="text-gray-500" /> : 
                  <ChevronRight size={20} className="text-gray-500" />
                }
              </button>
              
              {expandedTopics.has(item.topic) && (
                <div className="px-4 pb-4 border-t border-gray-100">
                  <p className="text-gray-700 mb-3">{item.description}</p>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-sm text-green-800">
                      <span className="font-semibold">Example:</span> {item.example}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Financial Calculators */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          🧮 Financial Calculators
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg border">
            <h5 className="font-semibold text-gray-900 mb-2">Compound Interest Calculator</h5>
            <p className="text-sm text-gray-600 mb-3">See how your money grows over time</p>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Coming Soon →
            </button>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg border">
            <h5 className="font-semibold text-gray-900 mb-2">Retirement Planner</h5>
            <p className="text-sm text-gray-600 mb-3">Calculate how much you need to retire</p>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Coming Soon →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};