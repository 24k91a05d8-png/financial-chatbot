# 🗄️ SQLite Database Integration Guide

Your Financial Assistant now has **persistent data storage** with SQLite! All your portfolio data, savings goals, transactions, and chat history are now saved and persist between sessions.

## 🚀 **Quick Setup (3 Steps)**

### **Step 1: Install Python Dependencies**
```bash
pip install -r requirements.txt
```

### **Step 2: Initialize the Database**
```bash
python init_database.py
```

### **Step 3: Start the Backend**
```bash
python chatbot_api.py
```

## 📊 **What's Stored in the Database**

### **🏗️ Database Tables**
- **`user`** - User profiles and preferences
- **`portfolio_item`** - Investment holdings
- **`savings_goal`** - Financial objectives
- **`transaction`** - Income/expense tracking
- **`chat_message`** - AI conversation history
- **`financial_insight`** - AI-generated recommendations

### **💾 Data Persistence**
- ✅ **Portfolio items** - Stocks, crypto, bonds
- ✅ **Savings goals** - Progress tracking
- ✅ **Transaction history** - Income/expenses
- ✅ **Chat conversations** - AI learns from history
- ✅ **User preferences** - Risk tolerance, income
- ✅ **AI insights** - Personalized recommendations

## 🔧 **Database Management**

### **Initialize Database**
```bash
# Create tables and sample data
python init_database.py

# Or use the API endpoint
curl -X POST http://localhost:5000/init-db
```

### **Check Database Status**
```bash
# Health check
curl http://localhost:5000/health

# Should return:
{
  "status": "healthy",
  "model": "ibm-granite/granite-3.3-2b-base",
  "database": "connected",
  "timestamp": "2024-01-01T12:00:00"
}
```

### **Reset Database**
```bash
# Remove and recreate
rm financial_assistant.db
python init_database.py
```

## 📱 **Frontend Integration**

### **API Service**
The frontend now uses `src/services/api.ts` to communicate with the database:

```typescript
import { portfolioAPI, goalsAPI, profileAPI, chatAPI } from '../services/api';

// Get portfolio data
const portfolio = await portfolioAPI.getAll();

// Add new goal
const newGoal = await goalsAPI.add({
  title: 'Vacation Fund',
  targetAmount: 5000,
  targetDate: '2024-06-30'
});

// Chat with AI (uses database context)
const response = await chatAPI.sendMessage('How is my portfolio doing?');
```

### **Database Status Component**
Add `DatabaseStatus` component to monitor database health:

```typescript
import DatabaseStatus from './components/DatabaseStatus';

// In your component
<DatabaseStatus onStatusChange={(status) => console.log('DB Status:', status)} />
```

## 🎯 **Enhanced AI Features**

### **Context-Aware Responses**
The AI now has access to:
- **Real portfolio data** from database
- **Current savings progress**
- **Transaction history**
- **User preferences**
- **Chat history**

### **Personalized Advice**
AI can now provide:
- **Portfolio-specific recommendations**
- **Goal progress analysis**
- **Spending pattern insights**
- **Historical performance review**
- **Customized financial education**

## 🔍 **API Endpoints**

### **Portfolio Management**
```
GET    /api/portfolio          # Get all portfolio items
POST   /api/portfolio          # Add new item
PUT    /api/portfolio/{id}     # Update item
DELETE /api/portfolio/{id}     # Delete item
```

### **Savings Goals**
```
GET    /api/goals              # Get all goals
POST   /api/goals              # Add new goal
PUT    /api/goals/{id}         # Update goal progress
```

### **User Profile**
```
GET    /api/profile            # Get user profile
PUT    /api/profile            # Update profile
```

### **Database Management**
```
POST   /init-db                # Initialize database
GET    /health                 # Health check
```

## 📊 **Sample Data Structure**

### **Portfolio Item**
```json
{
  "id": 1,
  "symbol": "AAPL",
  "name": "Apple Inc",
  "quantity": 10,
  "currentPrice": 150.0,
  "purchasePrice": 140.0,
  "type": "stock",
  "createdAt": "2024-01-01T12:00:00",
  "updatedAt": "2024-01-01T12:00:00"
}
```

### **Savings Goal**
```json
{
  "id": 1,
  "title": "Emergency Fund",
  "description": "6 months of living expenses",
  "targetAmount": 18000.0,
  "currentAmount": 5000.0,
  "targetDate": "2024-12-31",
  "category": "emergency",
  "progress": 27.78
}
```

### **Transaction**
```json
{
  "id": 1,
  "amount": -1200.0,
  "description": "Rent Payment",
  "category": "expense",
  "subcategory": "housing",
  "transactionDate": "2024-01-01"
}
```

## 🚨 **Troubleshooting**

### **Common Issues**

| Problem | Solution |
|---------|----------|
| Database not found | Run `python init_database.py` |
| Tables missing | Check database initialization |
| Connection refused | Ensure backend is running |
| Permission denied | Check file permissions |
| Import errors | Install `Flask-SQLAlchemy` |

### **Debug Commands**
```bash
# Check database file
ls -la financial_assistant.db

# View database contents (if sqlite3 is installed)
sqlite3 financial_assistant.db ".tables"
sqlite3 financial_assistant.db "SELECT * FROM user;"

# Check Python path
python -c "import models; print('Models imported successfully')"
```

## 🔒 **Security & Best Practices**

### **Data Protection**
- Database file is local (not exposed to internet)
- User authentication can be added later
- Input validation on all endpoints
- SQL injection protection via SQLAlchemy

### **Backup & Recovery**
```bash
# Backup database
cp financial_assistant.db financial_assistant_backup.db

# Restore from backup
cp financial_assistant_backup.db financial_assistant.db
```

## 📈 **Performance Tips**

### **Database Optimization**
- Indexes on frequently queried fields
- Connection pooling for multiple users
- Regular database maintenance
- Monitor query performance

### **Frontend Optimization**
- Cache frequently accessed data
- Implement pagination for large datasets
- Use optimistic updates for better UX
- Debounce API calls where appropriate

## 🎉 **What You Can Do Now**

1. **💾 Persistent Data** - All changes are saved automatically
2. **🤖 Smarter AI** - AI learns from your financial history
3. **📊 Real Analytics** - Track performance over time
4. **🎯 Goal Tracking** - Monitor progress on savings goals
5. **💰 Transaction History** - Track income and expenses
6. **🔄 Data Sync** - Frontend and backend stay in sync

## 🚀 **Next Steps**

1. **Customize your portfolio** with real investments
2. **Set personal savings goals** and track progress
3. **Add transactions** to monitor spending patterns
4. **Chat with AI** about your specific financial situation
5. **Review AI insights** based on your data
6. **Export data** for external analysis

---

**🎯 Your Financial Assistant is now a full-featured, data-driven application!** 

The AI can provide personalized advice based on your actual financial data, and all your information is safely stored and persistent. Start building your financial future with data-driven insights! 🚀💰
