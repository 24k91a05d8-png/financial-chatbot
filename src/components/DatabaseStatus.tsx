import React, { useState, useEffect } from 'react';
import { Database, CheckCircle, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { databaseAPI } from '../services/api';

interface DatabaseStatusProps {
  onStatusChange?: (status: 'connected' | 'disconnected' | 'initializing') => void;
}

const DatabaseStatus: React.FC<DatabaseStatusProps> = ({ onStatusChange }) => {
  const [status, setStatus] = useState<'checking' | 'connected' | 'disconnected' | 'initializing'>('checking');
  const [healthData, setHealthData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const checkDatabaseStatus = async () => {
    try {
      setStatus('checking');
      setError(null);
      
      const health = await databaseAPI.health();
      setHealthData(health);
      setStatus('connected');
      onStatusChange?.('connected');
    } catch (err: any) {
      setError(err.message || 'Failed to connect to database');
      setStatus('disconnected');
      onStatusChange?.('disconnected');
    }
  };

  const initializeDatabase = async () => {
    try {
      setStatus('initializing');
      setError(null);
      
      const result = await databaseAPI.init();
      console.log('Database initialized:', result);
      
      // Check status again after initialization
      await checkDatabaseStatus();
    } catch (err: any) {
      setError(err.message || 'Failed to initialize database');
      setStatus('disconnected');
      onStatusChange?.('disconnected');
    }
  };

  useEffect(() => {
    checkDatabaseStatus();
  }, []);

  const getStatusIcon = () => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'disconnected':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'initializing':
        return <RefreshCw className="w-5 h-5 text-blue-500 animate-spin" />;
      default:
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'connected':
        return 'Database Connected';
      case 'disconnected':
        return 'Database Disconnected';
      case 'initializing':
        return 'Initializing Database...';
      default:
        return 'Checking Status...';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'connected':
        return 'text-green-600';
      case 'disconnected':
        return 'text-red-600';
      case 'initializing':
        return 'text-blue-600';
      default:
        return 'text-yellow-600';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Database className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Database Status</h3>
        </div>
        <button
          onClick={checkDatabaseStatus}
          disabled={status === 'checking' || status === 'initializing'}
          className="p-2 text-gray-500 hover:text-gray-700 disabled:opacity-50"
          title="Refresh status"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {/* Status Display */}
        <div className="flex items-center space-x-3">
          {getStatusIcon()}
          <span className={`font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </span>
        </div>

        {/* Health Data */}
        {healthData && status === 'connected' && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="font-medium text-green-800">Status:</span>
                <span className="ml-2 text-green-700">{healthData.status}</span>
              </div>
              <div>
                <span className="font-medium text-green-800">Model:</span>
                <span className="ml-2 text-green-700">{healthData.model}</span>
              </div>
              <div>
                <span className="font-medium text-green-800">Database:</span>
                <span className="ml-2 text-green-700">{healthData.database}</span>
              </div>
              <div>
                <span className="font-medium text-green-800">Timestamp:</span>
                <span className="ml-2 text-green-700">
                  {new Date(healthData.timestamp).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex space-x-2">
          {status === 'disconnected' && (
            <button
              onClick={initializeDatabase}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Initialize Database
            </button>
          )}
          
          {status === 'connected' && (
            <button
              onClick={initializeDatabase}
              className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
            >
              Reset Database
            </button>
          )}
        </div>

        {/* Info */}
        <div className="text-xs text-gray-500">
          <p>• Database stores portfolio, goals, transactions, and chat history</p>
          <p>• AI uses this data for personalized financial advice</p>
          <p>• All data persists between sessions</p>
        </div>
      </div>
    </div>
  );
};

export default DatabaseStatus;
