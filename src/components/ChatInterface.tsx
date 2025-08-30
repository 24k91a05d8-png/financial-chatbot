import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, Volume2, VolumeX, Bot, User, Loader2 } from 'lucide-react';
import { Message, PortfolioItem, SavingsGoal } from '../types';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { chatAPI, testConnection } from '../services/api';

interface ChatInterfaceProps {
  portfolio: PortfolioItem[];
  goals: SavingsGoal[];
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ portfolio, goals }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI Financial Assistant powered by IBM Granite. I can help you with portfolio analysis, savings goals, financial education, and more. How can I assist you today? 💰",
      sender: 'ai',
      timestamp: new Date(),
      emotion: 'neutral'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'connected' | 'disconnected'>('checking');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { transcript, isListening: speechListening, startListening, stopListening } = useSpeechRecognition();

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Update input when speech transcript changes
  useEffect(() => {
    if (transcript) {
      setInputText(transcript);
    }
  }, [transcript]);

  // Update listening state
  useEffect(() => {
    setIsListening(speechListening);
  }, [speechListening]);

  // Check connection status on mount
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const result = await testConnection();
        setConnectionStatus(result.connected ? 'connected' : 'disconnected');
      } catch (error) {
        setConnectionStatus('disconnected');
      }
    };
    
    checkConnection();
  }, []);

  const addMessage = (text: string, sender: 'user' | 'ai', emotion?: Message['emotion']) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
      emotion
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const fetchAIResponse = async (userInput: string): Promise<string> => {
    try {
      // Use the database API service
      const response = await chatAPI.sendMessage(userInput, {
        portfolio,
        goals,
        recentMessages: messages.slice(-5) // Send last 5 messages for context
      });
      
      if (response?.response) {
        setApiError(null);
        return response.response;
      }
      
      return "I'm sorry, I couldn't generate a response at the moment. Please try again.";
    } catch (error: any) {
      console.error("API error:", error);
      setApiError(error?.message || "Unknown error");
      return "I'm experiencing technical difficulties. Please try again later or contact support.";
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage = inputText.trim();
    setInputText('');
    setIsLoading(true);
    setApiError(null);

    // Add user message
    addMessage(userMessage, 'user');

    try {
      // Get AI response
      const aiResponse = await fetchAIResponse(userMessage);
      addMessage(aiResponse, 'ai');
    } catch (error) {
      console.error('Error getting AI response:', error);
      addMessage("I'm sorry, I encountered an error while processing your request. Please try again.", 'ai');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleQuickQuestion = (question: string) => {
    setInputText(question);
    inputRef.current?.focus();
  };

  const getEmotionIcon = (emotion?: string) => {
    switch (emotion) {
      case 'stressed': return '😰';
      case 'excited': return '🎉';
      case 'confused': return '🤔';
      default: return '😊';
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg border border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="flex items-center space-x-3">
          <Bot size={24} />
          <div>
            <h3 className="font-semibold">AI Financial Assistant</h3>
            <p className="text-sm opacity-90">Powered by IBM Granite</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {/* Connection Status */}
          <div className="flex items-center space-x-2 text-xs">
            <div className={`w-2 h-2 rounded-full ${
              connectionStatus === 'connected' ? 'bg-green-400' : 
              connectionStatus === 'checking' ? 'bg-yellow-400' : 'bg-red-400'
            }`} />
            <span className="opacity-90">
              {connectionStatus === 'connected' ? 'Connected' : 
               connectionStatus === 'checking' ? 'Checking...' : 'Disconnected'}
            </span>
          </div>
          
          <button
            onClick={toggleMute}
            className="p-2 rounded-full hover:bg-white/20 transition-colors"
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`flex items-start space-x-2 max-w-[80%] ${
                message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                message.sender === 'user' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-200 text-gray-700'
              }`}>
                {message.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div
                className={`px-4 py-2 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm opacity-75">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  {message.emotion && (
                    <span className="text-lg">{getEmotionIcon(message.emotion)}</span>
                  )}
                </div>
                <p className="whitespace-pre-wrap">{message.text}</p>
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
              <Loader2 size={16} className="animate-spin" />
              <span className="text-gray-600">AI is thinking...</span>
            </div>
          </div>
        )}

        {apiError && (
          <div className="flex justify-start">
            <div className="bg-red-50 border border-red-200 px-4 py-2 rounded-lg">
              <p className="text-red-800 text-sm">⚠️ {apiError}</p>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Questions */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex flex-wrap gap-2 mb-3">
          {[
            "How's my portfolio doing?",
            "Should I diversify more?",
            "Explain compound interest",
            "Am I on track for my goals?"
          ].map((question, index) => (
            <button
              key={index}
              onClick={() => handleQuickQuestion(question)}
              className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about your finances..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            />
          </div>
          
          <button
            onClick={toggleListening}
            className={`p-2 rounded-lg transition-colors ${
              isListening 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            title={isListening ? 'Stop listening' : 'Start voice input'}
          >
            {isListening ? <MicOff size={20} /> : <Mic size={20} />}
          </button>
          
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim() || isLoading}
            className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Send message"
          >
            <Send size={20} />
          </button>
        </div>
        
        {isListening && (
          <div className="mt-2 text-center">
            <p className="text-sm text-gray-600">Listening... Speak now</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatInterface;
