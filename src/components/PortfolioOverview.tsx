import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, PieChart } from 'lucide-react';
import { PortfolioItem } from '../types';
import { calculatePortfolioValue, calculatePortfolioGainLoss, formatCurrency, formatPercentage } from '../utils/financialAnalysis';

interface PortfolioOverviewProps {
  portfolio: PortfolioItem[];
  onAddItem: (item: Omit<PortfolioItem, 'id'>) => void;
}

export const PortfolioOverview: React.FC<PortfolioOverviewProps> = ({ portfolio, onAddItem }) => {
  const totalValue = calculatePortfolioValue(portfolio);
  const gainLoss = calculatePortfolioGainLoss(portfolio);
  const gainLossPercentage = totalValue > 0 ? ((gainLoss / (totalValue - gainLoss)) * 100) : 0;
  
  const stockValue = portfolio
    .filter(item => item.type === 'stock')
    .reduce((sum, item) => sum + (item.quantity * item.currentPrice), 0);
  
  const cryptoValue = portfolio
    .filter(item => item.type === 'crypto')
    .reduce((sum, item) => sum + (item.quantity * item.currentPrice), 0);

  const topPerformer = portfolio.length > 0 
    ? portfolio.reduce((best, current) => {
        const currentGain = ((current.currentPrice - current.purchasePrice) / current.purchasePrice) * 100;
        const bestGain = ((best.currentPrice - best.purchasePrice) / best.purchasePrice) * 100;
        return currentGain > bestGain ? current : best;
      })
    : null;

  return (
    <div className="space-y-6">
      {/* Portfolio Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Value</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalValue)}</p>
            </div>
            <DollarSign className="text-blue-500" size={24} />
          </div>
        </div>

        <div className={`bg-white rounded-lg shadow-lg p-6 border-l-4 ${gainLoss >= 0 ? 'border-green-500' : 'border-red-500'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Gain/Loss</p>
              <p className={`text-2xl font-bold ${gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(Math.abs(gainLoss))}
              </p>
              <p className={`text-sm ${gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatPercentage(gainLossPercentage)}
              </p>
            </div>
            {gainLoss >= 0 ? 
              <TrendingUp className="text-green-500" size={24} /> : 
              <TrendingDown className="text-red-500" size={24} />
            }
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Stocks</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(stockValue)}</p>
              <p className="text-sm text-gray-500">
                {portfolio.filter(item => item.type === 'stock').length} holdings
              </p>
            </div>
            <PieChart className="text-green-500" size={24} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Crypto</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(cryptoValue)}</p>
              <p className="text-sm text-gray-500">
                {portfolio.filter(item => item.type === 'crypto').length} holdings
              </p>
            </div>
            <span className="text-2xl">₿</span>
          </div>
        </div>
      </div>

      {/* Top Performer */}
      {topPerformer && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            🏆 Top Performer
          </h4>
          <div className="flex items-center justify-between">
            <div>
              <h5 className="font-bold text-lg text-gray-900">{topPerformer.symbol}</h5>
              <p className="text-gray-600">{topPerformer.name}</p>
              <p className="text-sm text-gray-500">{topPerformer.quantity} shares</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(topPerformer.currentPrice)}
              </p>
              <p className="text-sm text-green-600">
                {formatPercentage(((topPerformer.currentPrice - topPerformer.purchasePrice) / topPerformer.purchasePrice) * 100)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Portfolio Holdings */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Holdings</h4>
        {portfolio.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              📈
            </div>
            <p className="text-gray-500">No investments tracked yet</p>
            <p className="text-sm text-gray-400 mt-2">Add your first investment to get started</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Asset</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Quantity</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Current Price</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Value</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Gain/Loss</th>
                </tr>
              </thead>
              <tbody>
                {portfolio.map((item, index) => {
                  const value = item.quantity * item.currentPrice;
                  const gainLoss = item.quantity * (item.currentPrice - item.purchasePrice);
                  const gainLossPercentage = ((item.currentPrice - item.purchasePrice) / item.purchasePrice) * 100;
                  
                  return (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <div className={`w-8 h-8 rounded-full mr-3 flex items-center justify-center text-white text-sm font-bold ${
                            item.type === 'stock' ? 'bg-green-500' : 'bg-orange-500'
                          }`}>
                            {item.symbol.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{item.symbol}</p>
                            <p className="text-sm text-gray-500">{item.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-right py-3 px-4 text-gray-900">{item.quantity}</td>
                      <td className="text-right py-3 px-4 text-gray-900">{formatCurrency(item.currentPrice)}</td>
                      <td className="text-right py-3 px-4 font-semibold text-gray-900">{formatCurrency(value)}</td>
                      <td className={`text-right py-3 px-4 font-semibold ${gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatCurrency(Math.abs(gainLoss))}
                        <br />
                        <span className="text-sm">
                          {formatPercentage(gainLossPercentage)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};