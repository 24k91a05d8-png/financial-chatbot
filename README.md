# 🤖 AI-Powered Financial Assistant

A modern, intelligent financial management application powered by **IBM Granite AI** that provides personalized financial advice, portfolio analysis, and educational content.

## ✨ Features

- **🤖 AI Financial Assistant** - Powered by IBM Granite 3.3-2B model
- **📊 Portfolio Management** - Track investments with real-time insights
- **🎯 Savings Goals** - Set and monitor financial objectives
- **📚 Financial Education** - Learn financial concepts in simple terms
- **🎤 Voice Interaction** - Speak to your AI assistant
- **📱 Modern UI** - Beautiful, responsive interface with Tailwind CSS
- **🔄 Real-time Updates** - Dynamic data and AI-powered insights

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher)
- **Python** (v3.8 or higher)
- **npm** or **yarn**

### 1. Clone and Setup

```bash
git clone <your-repo-url>
cd financial-main
```

### 2. Frontend Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will run on `http://localhost:5173`

### 3. Backend Setup

```bash
# Install Python dependencies
pip install -r requirements.txt

# Start the AI backend
python start_backend.py
```

The backend will run on `http://localhost:5000`

### 4. Alternative Backend Start

```bash
# Direct start
python chatbot_api.py
```

## 🏗️ Architecture

```
Frontend (React + TypeScript) ←→ Backend (Flask + Python) ←→ IBM Granite AI
     ↓                              ↓                           ↓
  User Interface              API Gateway              AI Model Inference
```

## 🔧 Configuration

### API Keys

The application uses your Hugging Face API token for IBM Granite model access:

```python
# In chatbot_api.py
HUGGINGFACE_API_TOKEN = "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"
```

### Environment Variables

Create a `.env` file for custom configuration:

```env
FLASK_ENV=development
FLASK_DEBUG=true
HUGGINGFACE_API_TOKEN=your_token_here
```

## 📁 Project Structure

```
financial-main/
├── src/                          # Frontend source code
│   ├── components/               # React components
│   │   ├── ChatInterface.tsx    # AI Chat interface
│   │   ├── Dashboard.tsx        # Main dashboard
│   │   ├── PortfolioChart.tsx   # Investment charts
│   │   └── ...                  # Other components
│   ├── hooks/                   # Custom React hooks
│   ├── types/                   # TypeScript type definitions
│   └── utils/                   # Utility functions
├── chatbot_api.py               # Flask backend API
├── start_backend.py             # Backend startup script
├── requirements.txt             # Python dependencies
└── package.json                 # Node.js dependencies
```

## 🎯 AI Features

### Financial Analysis
- Portfolio performance insights
- Investment recommendations
- Risk assessment
- Diversification strategies

### Smart Responses
- Context-aware financial advice
- Personalized recommendations
- Educational explanations
- Emotional intelligence

### Voice Integration
- Speech-to-text input
- Natural language processing
- Multi-modal interaction

## 🔌 API Endpoints

### Chat Endpoint
```
POST /chat
Content-Type: application/json

{
  "message": "How's my portfolio doing?",
  "context": {
    "portfolio": [...],
    "goals": [...],
    "recentMessages": [...]
  }
}
```

### Health Check
```
GET /health
```

## 🛠️ Development

### Frontend Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Run ESLint
npm run preview      # Preview production build
```

### Backend Development
```bash
python chatbot_api.py           # Start Flask server
python start_backend.py         # Start with setup checks
```

### Testing the AI
1. Start both frontend and backend
2. Navigate to the Chat tab
3. Ask financial questions like:
   - "How's my portfolio performing?"
   - "Should I diversify more?"
   - "Explain compound interest"
   - "Am I on track for my goals?"

## 🚨 Troubleshooting

### Common Issues

**Backend won't start:**
- Check Python version (3.8+ required)
- Install requirements: `pip install -r requirements.txt`
- Verify API token is valid

**Frontend can't connect to backend:**
- Ensure backend is running on port 5000
- Check CORS settings
- Verify network connectivity

**AI responses not working:**
- Check Hugging Face API token
- Verify model endpoint is accessible
- Check backend logs for errors

### Debug Mode

Enable debug logging in the backend:

```python
# In chatbot_api.py
app.run(host='0.0.0.0', port=5000, debug=True)
```

## 🔒 Security

- API tokens are stored securely
- CORS enabled for development
- Input validation and sanitization
- Rate limiting on API endpoints

## 📈 Performance

- Optimized AI model inference
- Efficient frontend rendering
- Responsive UI components
- Caching for repeated queries

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **IBM Granite** for the AI model
- **Hugging Face** for model hosting
- **React** and **TypeScript** community
- **Tailwind CSS** for styling

## 📞 Support

For issues and questions:
- Check the troubleshooting section
- Review backend logs
- Verify API connectivity
- Check browser console for errors

---

**Made with ❤️ and AI** - Your personal financial assistant powered by IBM Granite!
