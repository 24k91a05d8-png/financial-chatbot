from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from sqlalchemy.sql import func

db = SQLAlchemy()

class User(db.Model):
    """User model for authentication and profile management"""
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    created_at = db.Column(db.DateTime, default=func.now())
    updated_at = db.Column(db.DateTime, default=func.now(), onupdate=func.now())
    
    # Profile information
    risk_tolerance = db.Column(db.String(20), default='moderate')  # conservative, moderate, aggressive
    monthly_income = db.Column(db.Float, default=0.0)
    monthly_expenses = db.Column(db.Float, default=0.0)
    financial_goals = db.Column(db.Text)  # JSON string of goals
    
    # Relationships
    portfolios = db.relationship('PortfolioItem', backref='user', lazy=True, cascade='all, delete-orphan')
    savings_goals = db.relationship('SavingsGoal', backref='user', lazy=True, cascade='all, delete-orphan')
    transactions = db.relationship('Transaction', backref='user', lazy=True, cascade='all, delete-orphan')
    chat_messages = db.relationship('ChatMessage', backref='user', lazy=True, cascade='all, delete-orphan')

class PortfolioItem(db.Model):
    """Portfolio investment items"""
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    
    # Investment details
    symbol = db.Column(db.String(20), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    quantity = db.Column(db.Float, nullable=False)
    current_price = db.Column(db.Float, nullable=False)
    purchase_price = db.Column(db.Float, nullable=False)
    purchase_date = db.Column(db.DateTime, default=func.now())
    investment_type = db.Column(db.String(20), default='stock')  # stock, crypto, bond, etf
    
    # Metadata
    created_at = db.Column(db.DateTime, default=func.now())
    updated_at = db.Column(db.DateTime, default=func.now(), onupdate=func.now())
    
    def to_dict(self):
        """Convert to dictionary for API responses"""
        return {
            'id': self.id,
            'symbol': self.symbol,
            'name': self.name,
            'quantity': self.quantity,
            'currentPrice': self.current_price,
            'purchasePrice': self.purchase_price,
            'purchaseDate': self.purchase_date.isoformat() if self.purchase_date else None,
            'type': self.investment_type,
            'createdAt': self.created_at.isoformat() if self.created_at else None,
            'updatedAt': self.updated_at.isoformat() if self.updated_at else None
        }

class SavingsGoal(db.Model):
    """Savings goals and targets"""
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    
    # Goal details
    title = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    target_amount = db.Column(db.Float, nullable=False)
    current_amount = db.Column(db.Float, default=0.0)
    target_date = db.Column(db.Date, nullable=False)
    category = db.Column(db.String(30), default='other')  # emergency, vacation, house, retirement, other
    
    # Progress tracking
    created_at = db.Column(db.DateTime, default=func.now())
    updated_at = db.Column(db.DateTime, default=func.now(), onupdate=func.now())
    
    def to_dict(self):
        """Convert to dictionary for API responses"""
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'targetAmount': self.target_amount,
            'currentAmount': self.current_amount,
            'targetDate': self.target_date.isoformat() if self.target_date else None,
            'category': self.category,
            'progress': (self.current_amount / self.target_amount * 100) if self.target_amount > 0 else 0,
            'createdAt': self.created_at.isoformat() if self.created_at else None,
            'updatedAt': self.updated_at.isoformat() if self.updated_at else None
        }

class Transaction(db.Model):
    """Financial transactions for tracking income/expenses"""
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    
    # Transaction details
    amount = db.Column(db.Float, nullable=False)
    description = db.Column(db.String(200), nullable=False)
    category = db.Column(db.String(50), nullable=False)  # income, expense, investment, transfer
    subcategory = db.Column(db.String(50))  # food, transportation, salary, etc.
    transaction_date = db.Column(db.Date, nullable=False)
    
    # Metadata
    created_at = db.Column(db.DateTime, default=func.now())
    updated_at = db.Column(db.DateTime, default=func.now(), onupdate=func.now())
    
    def to_dict(self):
        """Convert to dictionary for API responses"""
        return {
            'id': self.id,
            'amount': self.amount,
            'description': self.description,
            'category': self.category,
            'subcategory': self.subcategory,
            'transactionDate': self.transaction_date.isoformat() if self.transaction_date else None,
            'createdAt': self.created_at.isoformat() if self.created_at else None,
            'updatedAt': self.updated_at.isoformat() if self.updated_at else None
        }

class ChatMessage(db.Model):
    """Chat history for AI context and learning"""
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    
    # Message details
    message_text = db.Column(db.Text, nullable=False)
    sender = db.Column(db.String(10), nullable=False)  # user, ai
    response_text = db.Column(db.Text)  # AI response for user messages
    emotion = db.Column(db.String(20))  # neutral, stressed, excited, confused
    
    # AI context
    context_data = db.Column(db.Text)  # JSON string of portfolio/goals context
    ai_model = db.Column(db.String(50), default='ibm-granite')
    
    # Metadata
    created_at = db.Column(db.DateTime, default=func.now())
    
    def to_dict(self):
        """Convert to dictionary for API responses"""
        return {
            'id': self.id,
            'messageText': self.message_text,
            'sender': self.sender,
            'responseText': self.response_text,
            'emotion': self.emotion,
            'contextData': self.context_data,
            'aiModel': self.ai_model,
            'createdAt': self.created_at.isoformat() if self.created_at else None
        }

class FinancialInsight(db.Model):
    """AI-generated financial insights and recommendations"""
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    
    # Insight details
    insight_type = db.Column(db.String(30), nullable=False)  # prediction, recommendation, warning, analysis
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    category = db.Column(db.String(30))  # spending, investment, savings, debt
    confidence = db.Column(db.Float, default=0.0)  # 0.0 to 1.0
    
    # AI metadata
    ai_model = db.Column(db.String(50), default='ibm-granite')
    context_data = db.Column(db.Text)  # JSON string of data used for insight
    
    # Metadata
    created_at = db.Column(db.DateTime, default=func.now())
    is_active = db.Column(db.Boolean, default=True)
    
    def to_dict(self):
        """Convert to dictionary for API responses"""
        return {
            'id': self.id,
            'insightType': self.insight_type,
            'title': self.title,
            'description': self.description,
            'category': self.category,
            'confidence': self.confidence,
            'aiModel': self.ai_model,
            'contextData': self.context_data,
            'createdAt': self.created_at.isoformat() if self.created_at else None,
            'isActive': self.is_active
        }
