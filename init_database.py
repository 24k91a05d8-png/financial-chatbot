#!/usr/bin/env python3
"""
Database initialization script for Financial Assistant
"""

import os
import sys
from pathlib import Path

# Add the current directory to Python path
sys.path.append(str(Path(__file__).parent))

from chatbot_api import app, db
from models import User, PortfolioItem, SavingsGoal, Transaction
from datetime import datetime

def init_database():
    """Initialize the database with tables and sample data"""
    print("🗄️ Initializing Financial Assistant Database...")
    print("=" * 60)
    
    try:
        with app.app_context():
            # Create all tables
            print("📋 Creating database tables...")
            db.create_all()
            print("✅ Tables created successfully")
            
            # Check if default user exists
            if User.query.first():
                print("👤 Default user already exists, skipping creation")
                return
            
            # Create default user
            print("👤 Creating default user...")
            default_user = User(
                username='default_user',
                email='user@example.com',
                risk_tolerance='moderate',
                monthly_income=5000.0,
                monthly_expenses=3000.0,
                financial_goals='["Build emergency fund", "Save for retirement", "Buy a house"]'
            )
            db.session.add(default_user)
            db.session.commit()
            print("✅ Default user created")
            
            # Add sample portfolio items
            print("📊 Adding sample portfolio items...")
            sample_portfolio = [
                PortfolioItem(
                    user_id=default_user.id,
                    symbol='AAPL',
                    name='Apple Inc',
                    quantity=10,
                    current_price=150.0,
                    purchase_price=140.0,
                    investment_type='stock'
                ),
                PortfolioItem(
                    user_id=default_user.id,
                    symbol='GOOGL',
                    name='Alphabet Inc',
                    quantity=5,
                    current_price=2800.0,
                    purchase_price=2700.0,
                    investment_type='stock'
                ),
                PortfolioItem(
                    user_id=default_user.id,
                    symbol='MSFT',
                    name='Microsoft Corporation',
                    quantity=8,
                    current_price=300.0,
                    purchase_price=280.0,
                    investment_type='stock'
                ),
                PortfolioItem(
                    user_id=default_user.id,
                    symbol='BTC',
                    name='Bitcoin',
                    quantity=0.5,
                    current_price=45000.0,
                    purchase_price=40000.0,
                    investment_type='crypto'
                )
            ]
            
            for item in sample_portfolio:
                db.session.add(item)
            db.session.commit()
            print("✅ Sample portfolio items added")
            
            # Add sample savings goals
            print("🎯 Adding sample savings goals...")
            sample_goals = [
                SavingsGoal(
                    user_id=default_user.id,
                    title='Emergency Fund',
                    description='6 months of living expenses for financial security',
                    target_amount=18000.0,
                    current_amount=5000.0,
                    target_date=datetime(2024, 12, 31).date(),
                    category='emergency'
                ),
                SavingsGoal(
                    user_id=default_user.id,
                    title='Vacation Fund',
                    description='Trip to Europe next summer',
                    target_amount=5000.0,
                    current_amount=1500.0,
                    target_date=datetime(2024, 6, 30).date(),
                    category='vacation'
                ),
                SavingsGoal(
                    user_id=default_user.id,
                    title='House Down Payment',
                    description='20% down payment for a $300,000 house',
                    target_amount=60000.0,
                    current_amount=15000.0,
                    target_date=datetime(2026, 12, 31).date(),
                    category='house'
                ),
                SavingsGoal(
                    user_id=default_user.id,
                    title='Retirement Fund',
                    description='Additional retirement savings beyond 401k',
                    target_amount=100000.0,
                    current_amount=25000.0,
                    target_date=datetime(2030, 12, 31).date(),
                    category='retirement'
                )
            ]
            
            for goal in sample_goals:
                db.session.add(goal)
            db.session.commit()
            print("✅ Sample savings goals added")
            
            # Add sample transactions
            print("💰 Adding sample transactions...")
            sample_transactions = [
                Transaction(
                    user_id=default_user.id,
                    amount=5000.0,
                    description='Monthly Salary',
                    category='income',
                    subcategory='salary',
                    transaction_date=datetime.now().date()
                ),
                Transaction(
                    user_id=default_user.id,
                    amount=-1200.0,
                    description='Rent Payment',
                    category='expense',
                    subcategory='housing',
                    transaction_date=datetime.now().date()
                ),
                Transaction(
                    user_id=default_user.id,
                    amount=-400.0,
                    description='Grocery Shopping',
                    category='expense',
                    subcategory='food',
                    transaction_date=datetime.now().date()
                ),
                Transaction(
                    user_id=default_user.id,
                    amount=-200.0,
                    description='Gas and Transportation',
                    category='expense',
                    subcategory='transportation',
                    transaction_date=datetime.now().date()
                ),
                Transaction(
                    user_id=default_user.id,
                    amount=-1000.0,
                    description='Investment Contribution',
                    category='investment',
                    subcategory='portfolio',
                    transaction_date=datetime.now().date()
                )
            ]
            
            for tx in sample_transactions:
                db.session.add(tx)
            db.session.commit()
            print("✅ Sample transactions added")
            
            print("\n" + "=" * 60)
            print("🎉 Database initialization completed successfully!")
            print("📊 Sample data includes:")
            print("   • 4 portfolio items (stocks + crypto)")
            print("   • 4 savings goals with realistic targets")
            print("   • 5 sample transactions (income/expenses)")
            print("   • Default user profile")
            print("=" * 60)
            
    except Exception as e:
        print(f"❌ Error initializing database: {e}")
        sys.exit(1)

def check_database():
    """Check database status and show current data"""
    print("🔍 Checking database status...")
    print("=" * 60)
    
    try:
        with app.app_context():
            # Check tables
            tables = db.engine.table_names()
            print(f"📋 Database tables: {', '.join(tables)}")
            
            # Check user count
            user_count = User.query.count()
            print(f"👤 Users: {user_count}")
            
            # Check portfolio items
            portfolio_count = PortfolioItem.query.count()
            print(f"📊 Portfolio items: {portfolio_count}")
            
            # Check savings goals
            goals_count = SavingsGoal.query.count()
            print(f"🎯 Savings goals: {goals_count}")
            
            # Check transactions
            tx_count = Transaction.query.count()
            print(f"💰 Transactions: {tx_count}")
            
            if user_count > 0:
                user = User.query.first()
                print(f"\n👤 Default user: {user.username} ({user.email})")
                print(f"   Risk tolerance: {user.risk_tolerance}")
                print(f"   Monthly income: ${user.monthly_income:,.2f}")
                print(f"   Monthly expenses: ${user.monthly_expenses:,.2f}")
            
    except Exception as e:
        print(f"❌ Error checking database: {e}")

if __name__ == "__main__":
    print("🚀 Financial Assistant Database Initialization")
    print("=" * 60)
    
    # Check if database file exists
    db_path = Path("financial_assistant.db")
    if db_path.exists():
        print(f"📁 Database file found: {db_path}")
        choice = input("Do you want to reinitialize the database? (y/N): ").lower()
        if choice == 'y':
            print("🗑️ Removing existing database...")
            db_path.unlink()
            init_database()
        else:
            check_database()
    else:
        print("📁 No existing database found")
        init_database()
    
    print("\n🎯 Database setup complete!")
    print("You can now start the backend with: python chatbot_api.py")
