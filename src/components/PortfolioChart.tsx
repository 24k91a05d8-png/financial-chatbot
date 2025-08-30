import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { PortfolioItem } from '../types';
import { formatCurrency } from '../utils/financialAnalysis';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

interface PortfolioChartProps {
  portfolio: PortfolioItem[];
}

export const PortfolioChart: React.FC<PortfolioChartProps> = ({ portfolio }) => {
  const barData = {
    labels: portfolio.map(item => item.symbol),
    datasets: [
      {
        label: 'Current Value',
        data: portfolio.map(item => item.quantity * item.currentPrice),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1,
      },
      {
        label: 'Purchase Value',
        data: portfolio.map(item => item.quantity * item.purchasePrice),
        backgroundColor: 'rgba(156, 163, 175, 0.8)',
        borderColor: 'rgba(156, 163, 175, 1)',
        borderWidth: 1,
      }
    ]
  };

  const assetTypeData = {
    labels: ['Stocks', 'Cryptocurrency'],
    datasets: [
      {
        data: [
          portfolio.filter(item => item.type === 'stock').reduce((sum, item) => sum + (item.quantity * item.currentPrice), 0),
          portfolio.filter(item => item.type === 'crypto').reduce((sum, item) => sum + (item.quantity * item.currentPrice), 0)
        ],
        backgroundColor: ['rgba(34, 197, 94, 0.8)', 'rgba(249, 115, 22, 0.8)'],
        borderColor: ['rgba(34, 197, 94, 1)', 'rgba(249, 115, 22, 1)'],
        borderWidth: 2,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Portfolio Performance',
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            return `${context.dataset.label}: ${formatCurrency(context.parsed.y)}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: any) => formatCurrency(value)
        }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      title: {
        display: true,
        text: 'Asset Allocation',
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = ((context.parsed / total) * 100).toFixed(1);
            return `${context.label}: ${formatCurrency(context.parsed)} (${percentage}%)`;
          }
        }
      }
    }
  };

  if (portfolio.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Portfolio Overview</h3>
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            📊
          </div>
          <p className="text-gray-500">No portfolio data available</p>
          <p className="text-sm text-gray-400 mt-2">Add some investments to see your portfolio visualization</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <Bar data={barData} options={chartOptions} />
      </div>
      
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="max-w-md mx-auto">
          <Doughnut data={assetTypeData} options={doughnutOptions} />
        </div>
      </div>
    </div>
  );
};