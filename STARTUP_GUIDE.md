# 🚀 Quick Startup Guide

Get your AI Financial Assistant running in 3 simple steps!

## 📋 Prerequisites

- **Python 3.8+** installed
- **Node.js 16+** installed
- **Internet connection** for AI model access

## ⚡ Quick Start (3 Steps)

### Step 1: Start the AI Backend
```bash
# Windows (Command Prompt)
start_backend.bat

# Windows (PowerShell)
.\start_backend.ps1

# Mac/Linux
python start_backend.py
```

**Wait for:** "🚀 Starting backend server..." message

### Step 2: Start the Frontend
```bash
# In a new terminal/command prompt
npm install
npm run dev
```

**Wait for:** "Local: http://localhost:5173" message

### Step 3: Test the AI
1. Open your browser to `http://localhost:5173`
2. Click the **Chat** tab
3. Ask: "How's my portfolio doing?"
4. Watch the AI respond! 🤖

## 🔍 Verify Everything Works

### Backend Health Check
Visit: `http://localhost:5000/health`
Should show: `{"status": "healthy", "model": "ibm-granite/granite-3.3-2b-base"}`

### Test AI Integration
```bash
python test_ai.py
```

## 🚨 Common Issues & Fixes

| Problem | Solution |
|---------|----------|
| Backend won't start | Check Python version: `python --version` |
| Frontend can't connect | Ensure backend is running on port 5000 |
| AI not responding | Check API token in `chatbot_api.py` |
| Port already in use | Kill process or change port in code |

## 📱 What You Can Do Now

- **💬 Chat with AI** about your finances
- **📊 Manage portfolio** with real data
- **🎯 Set savings goals** and track progress
- **📚 Learn finance** with AI explanations
- **🎤 Use voice input** for hands-free interaction

## 🎯 Next Steps

1. **Customize your portfolio** with real investments
2. **Set personal savings goals**
3. **Ask AI for financial advice**
4. **Explore all features** in the dashboard

---

**🎉 You're all set!** Your AI Financial Assistant is ready to help! 🚀
