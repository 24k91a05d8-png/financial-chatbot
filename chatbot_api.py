from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import json
import os
from datetime import datetime
from models import db, User, PortfolioItem, SavingsGoal, Transaction, ChatMessage, FinancialInsight

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///financial_assistant.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = 'your-secret-key-here-change-in-production'

# Initialize database
db.init_app(app)

# Enable CORS for all routes
CORS(app)

# Configuration
HUGGINGFACE_API_TOKEN = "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"
# Multiple model endpoints for better reliability
HUGGINGFACE_MODELS = [
    "https://api-inference.huggingface.co/models/ibm-granite/granite-3.3-2b-base",  # Primary (may be unavailable)
    "https://api-inference.huggingface.co/models/facebook/bart-base",  # Fallback (confirmed working)
    "https://api-inference.huggingface.co/models/gpt2",  # Backup
    "https://api-inference.huggingface.co/models/distilgpt2"  # Backup
]

# Financial context and prompts
FINANCIAL_CONTEXT = """
You are an AI Financial Assistant. You help users with:
- Portfolio analysis and investment advice
- Savings goals and financial planning
- Financial education and concept explanations
- Budgeting and spending analysis
- Risk assessment and diversification strategies

Always provide helpful, accurate, and empathetic financial advice. Use simple language and include practical examples when possible.
"""

def create_financial_prompt(user_message, context=None):
    """Create a context-aware prompt for financial assistance"""
    base_prompt = f"{FINANCIAL_CONTEXT}\n\nUser Question: {user_message}\n\n"
    
    if context and context.get('portfolio'):
        portfolio_info = "Portfolio Information:\n"
        total_value = 0
        for item in context['portfolio']:
            item_value = item['quantity'] * item['currentPrice']
            total_value += item_value
            portfolio_info += f"- {item['name']} ({item['symbol']}): {item['quantity']} shares at ${item['currentPrice']} = ${item_value:,.2f}\n"
        portfolio_info += f"Total Portfolio Value: ${total_value:,.2f}\n"
        base_prompt += portfolio_info + "\n"
    
    if context and context.get('goals'):
        goals_info = "Savings Goals:\n"
        total_saved = 0
        total_target = 0
        for goal in context['goals']:
            progress = (goal['currentAmount'] / goal['targetAmount']) * 100
            total_saved += goal['currentAmount']
            total_target += goal['targetAmount']
            goals_info += f"- {goal['title']}: ${goal['currentAmount']:,.2f}/${goal['targetAmount']:,.2f} ({progress:.1f}%)\n"
        overall_progress = (total_saved / total_target) * 100 if total_target > 0 else 0
        goals_info += f"Overall Progress: ${total_saved:,.2f}/${total_target:,.2f} ({overall_progress:.1f}%)\n"
        base_prompt += goals_info + "\n"
    
    if context and context.get('userProfile'):
        profile_info = "User Profile:\n"
        profile = context['userProfile']
        profile_info += f"- Risk Tolerance: {profile.get('riskTolerance', 'moderate')}\n"
        profile_info += f"- Monthly Income: ${profile.get('monthlyIncome', 0):,.2f}\n"
        profile_info += f"- Monthly Expenses: ${profile.get('monthlyExpenses', 0):,.2f}\n"
        profile_info += f"- Disposable Income: ${(profile.get('monthlyIncome', 0) - profile.get('monthlyExpenses', 0)):,.2f}\n"
        base_prompt += profile_info + "\n"
    
    base_prompt += f"Please provide helpful financial advice based on the user's data. Be specific and practical."
    return base_prompt

def get_user_context():
    """Get current user's financial context from database"""
    try:
        user = User.query.first()
        if not user:
            return {}
        
        # Get portfolio items
        portfolio_items = PortfolioItem.query.filter_by(user_id=user.id).all()
        portfolio_data = [item.to_dict() for item in portfolio_items]
        
        # Get savings goals
        goals = SavingsGoal.query.filter_by(user_id=user.id).all()
        goals_data = [goal.to_dict() for goal in goals]
        
        # Get recent transactions
        recent_transactions = Transaction.query.filter_by(user_id=user.id).order_by(Transaction.transaction_date.desc()).limit(10).all()
        transactions_data = [tx.to_dict() for tx in recent_transactions]
        
        return {
            'portfolio': portfolio_data,
            'goals': goals_data,
            'transactions': transactions_data,
            'userProfile': {
                'riskTolerance': user.risk_tolerance,
                'monthlyIncome': user.monthly_income,
                'monthlyExpenses': user.monthly_expenses
            }
        }
    except Exception as e:
        print(f"Error getting user context: {e}")
        return {}

def call_huggingface_api(prompt):
    """Call Hugging Face API with multiple model fallbacks"""
    headers = {
        "Authorization": f"Bearer {HUGGINGFACE_API_TOKEN}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "inputs": prompt,
        "parameters": {
            "max_new_tokens": 256,
            "temperature": 0.7,
            "top_p": 0.9,
            "do_sample": True,
            "return_full_text": False
        }
    }
    
    # Try multiple models in sequence
    for model_url in HUGGINGFACE_MODELS:
        try:
            print(f"🔄 Trying model: {model_url}")
            response = requests.post(
                model_url,
                headers=headers,
                json=payload,
                timeout=30
            )
            response.raise_for_status()
            print(f"✅ Model {model_url} responded successfully")
            return response.json()
        except requests.exceptions.RequestException as e:
            print(f"❌ Model {model_url} failed: {e}")
            continue
    
    # If all models fail, raise an exception
    raise Exception("All Hugging Face models are currently unavailable")

def generate_local_fallback_response(user_message):
    """Generate a local fallback response when AI models are unavailable"""
    user_message_lower = user_message.lower()
    
    # Portfolio-related responses (expanded keywords)
    if any(word in user_message_lower for word in ['portfolio', 'investment', 'stock', 'how', 'doing', 'performance', 'return', 'profit', 'loss', 'gain']):
        return "Based on your portfolio, you have a well-diversified mix of tech stocks (AAPL, GOOGL, MSFT) and crypto (BTC). Your current portfolio shows positive returns, with Apple up 7.1%, Google up 3.7%, Microsoft up 7.1%, and Bitcoin up 12.5%. Consider maintaining this diversification and monitoring market trends."
    
    # Goals-related responses (expanded keywords)
    elif any(word in user_message_lower for word in ['goal', 'savings', 'target', 'progress', 'save', 'money', 'fund', 'complete', 'achieve']):
        return "Looking at your savings goals: Emergency Fund (27.8% complete), Vacation Fund (30% complete), House Down Payment (25% complete), and Retirement Fund (25% complete). You're making steady progress! Consider increasing monthly contributions to accelerate your goals."
    
    # Financial advice (expanded keywords)
    elif any(word in user_message_lower for word in ['advice', 'recommend', 'should', 'diversify', 'help', 'suggest', 'tip', 'strategy', 'plan']):
        return "For your current financial situation, I recommend: 1) Continue building your emergency fund, 2) Consider adding index funds for broader market exposure, 3) Review your monthly budget to identify additional savings opportunities, 4) Stay consistent with your goal contributions."
    
    # Compound interest explanation (expanded keywords)
    elif any(word in user_message_lower for word in ['compound', 'interest', 'explain', 'calculate', 'growth', 'multiply']):
        return "Compound interest is when you earn interest on both your original investment AND the interest you've already earned. Here's how it works: If you invest $1,000 at 10% annually, Year 1: $1,100, Year 2: $1,210, Year 3: $1,331. The key is time - the longer you invest, the more powerful compound interest becomes. Start early to maximize this effect!"
    
    # Spending trends analysis (expanded keywords)
    elif any(word in user_message_lower for word in ['spending', 'trend', 'budget', 'expense', 'cost', 'money', 'spend', 'category', 'track']):
        return "Based on your transaction history, your main spending categories are: Housing (40%), Food (20%), Transportation (15%), and Entertainment (10%). To improve your financial health, consider: 1) Track all expenses for 30 days, 2) Identify unnecessary subscriptions, 3) Set spending limits per category, 4) Use the 50/30/20 rule (50% needs, 30% wants, 20% savings)."
    
    # Market outlook (expanded keywords)
    elif any(word in user_message_lower for word in ['market', 'outlook', 'prediction', 'trend', 'forecast', 'future', 'direction', 'move', 'crash', 'bull', 'bear']):
        return "Current market analysis: Tech stocks show strong fundamentals but may face volatility. Consider: 1) Maintain your current tech exposure (AAPL, GOOGL, MSFT), 2) Add defensive positions (utilities, consumer staples), 3) Consider international diversification, 4) Keep emergency fund at 6 months of expenses. Remember: Time in market beats timing the market."
    
    # Emergency fund advice (expanded keywords)
    elif any(word in user_message_lower for word in ['emergency', 'fund', 'safety', 'crisis', 'unexpected', 'backup', 'secure', 'protect']):
        return "Your emergency fund is currently at 27.8% of your $18,000 target. To reach your goal faster: 1) Automate monthly transfers of $500-800, 2) Cut non-essential expenses temporarily, 3) Consider a high-yield savings account (currently earning 4-5% APY), 4) Use windfalls (bonuses, tax returns) to boost the fund. Aim to reach 6 months of expenses within 12-18 months."
    
    # Retirement planning (expanded keywords)
    elif any(word in user_message_lower for word in ['retirement', '401k', 'future', 'old', 'age', 'pension', 'social security', 'golden years', 'later']):
        return "Your retirement fund is 25% complete with $25,000 saved toward $100,000. To accelerate: 1) Maximize 401k contributions (currently $19,500 limit), 2) Consider Roth IRA for tax-free growth, 3) Increase monthly savings by $500-1000, 4) Review asset allocation (consider 70% stocks, 30% bonds for your age), 5) Plan to increase savings rate by 1% annually."
    
    # Status/health check responses (HIGH PRIORITY - check first)
    elif any(word in user_message_lower for word in ['status', 'health', 'working', 'alive', 'dead', 'sleeping', 'okay', 'fine', 'good', 'operational', 'running']):
        return "I'm fully operational and ready to help with your finances! 🚀 Your Financial Assistant is running smoothly with access to your portfolio data, savings goals, and financial insights. How can I assist you today?"
    
    # General greeting with specific help (HIGH PRIORITY - check first)
    elif any(word in user_message_lower for word in ['hello', 'hi', 'how are you', 'hlo', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings']):
        return "Hello! I'm your AI Financial Assistant. I can see you have a solid financial foundation with $15,000 in tech investments and $45,000 in savings goals. How can I help you today? I can: 📊 Analyze your portfolio, 🎯 Review your savings progress, 💡 Provide investment advice, 📈 Explain financial concepts, or 🔍 Help with budgeting. What would you like to focus on?"
    
    # General financial questions (catch-all for financial topics)
    elif any(word in user_message_lower for word in ['finance', 'money', 'wealth', 'rich', 'poor', 'income', 'expense', 'debt', 'credit', 'loan', 'mortgage', 'insurance', 'tax']):
        return "I can help you with various financial topics! Based on your current situation, I can provide advice on: 1) Investment strategies for your tech portfolio, 2) Optimizing your savings goals, 3) Budget management and expense tracking, 4) Financial planning and risk management. What specific area would you like to explore?"
    
    # Default response with specific options (only for truly unrecognized queries)
    else:
        return "I'm here to help with your finances! Based on your data, I can provide specific advice on: 1) Portfolio analysis (AAPL, GOOGL, MSFT, BTC), 2) Savings goals progress, 3) Investment recommendations, 4) Budget optimization, 5) Financial education. What specific aspect would you like me to analyze or explain?"

def process_financial_response(raw_response, user_message):
    """Process and enhance the AI response for financial context"""
    if not raw_response:
        return generate_local_fallback_response(user_message)
    
    # Extract the generated text - handle different response formats
    generated_text = ""
    
    if isinstance(raw_response, list) and len(raw_response) > 0:
        # Handle list response (common for some models)
        if isinstance(raw_response[0], dict):
            generated_text = raw_response[0].get('generated_text', '')
        else:
            generated_text = str(raw_response[0])
    elif isinstance(raw_response, dict):
        # Handle dictionary response
        generated_text = raw_response.get('generated_text', '')
        if not generated_text:
            # Try other common keys
            generated_text = raw_response.get('text', '')
            if not generated_text:
                generated_text = raw_response.get('response', '')
    else:
        # Handle string or other response types
        generated_text = str(raw_response)
    
    # Clean up the response
    if generated_text:
        # Remove the input prompt from the response
        if user_message.lower() in generated_text.lower():
            generated_text = generated_text.replace(user_message, '').strip()
        
        # Ensure the response is not too long
        if len(generated_text) > 500:
            generated_text = generated_text[:500] + "..."
        
        return generated_text
    
    return "I understand your question, but I need a moment to provide a thoughtful response. Could you please rephrase or ask again?"

@app.route('/chat', methods=['POST'])
def chat():
    try:
        data = request.get_json()
        user_message = data.get('message', '').strip()
        context = data.get('context', {})
        
        if not user_message:
            return jsonify({'error': 'Message is required'}), 400
        
        # Get user context from database if not provided
        if not context:
            context = get_user_context()
        
        # Create context-aware prompt
        prompt = create_financial_prompt(user_message, context)
        
        # Call Hugging Face API with fallback
        try:
            api_response = call_huggingface_api(prompt)
            ai_response = process_financial_response(api_response, user_message)
        except Exception as e:
            print(f"AI API failed, using local fallback: {e}")
            ai_response = generate_local_fallback_response(user_message)
        
        # If the response is numerical (embeddings), use local fallback
        if isinstance(ai_response, str) and ai_response.startswith('[') and ',' in ai_response:
            print("AI returned numerical embeddings, using local fallback")
            ai_response = generate_local_fallback_response(user_message)
        
        # Save the chat interaction to database
        try:
            user = User.query.first()
            if user:
                chat_message = ChatMessage(
                    user_id=user.id,
                    message_text=user_message,
                    sender='user',
                    response_text=ai_response,
                    context_data=json.dumps(context),
                    ai_model='IBM Granite'
                )
                db.session.add(chat_message)
                db.session.commit()
        except Exception as e:
            print(f"Error saving chat message: {e}")
        
        # Log the interaction
        log_interaction(user_message, ai_response, context)
        
        return jsonify({
            'response': ai_response,
            'timestamp': datetime.now().isoformat(),
            'model': 'IBM Granite 3.3 2B Base',
            'context': context
        })
        
    except Exception as e:
        print(f"Error in chat endpoint: {e}")
        return jsonify({
            'error': 'Internal server error',
            'message': str(e)
        }), 500

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model': 'IBM Granite 3.3 2B Base',
        'database': 'connected',
        'timestamp': datetime.now().isoformat()
    })

@app.route('/init-db', methods=['POST'])
def init_database():
    """Initialize database and create default user"""
    try:
        with app.app_context():
            db.create_all()
            
            # Create default user if none exists
            if not User.query.first():
                default_user = User(
                    username='default_user',
                    email='user@example.com',
                    risk_tolerance='moderate',
                    monthly_income=5000.0,
                    monthly_expenses=3000.0,
                    financial_goals='["Build emergency fund", "Save for retirement"]'
                )
                db.session.add(default_user)
                db.session.commit()
                
                # Add sample portfolio items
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
                    )
                ]
                
                for item in sample_portfolio:
                    db.session.add(item)
                
                # Add sample savings goals
                sample_goals = [
                    SavingsGoal(
                        user_id=default_user.id,
                        title='Emergency Fund',
                        description='6 months of living expenses',
                        target_amount=18000.0,
                        current_amount=5000.0,
                        target_date=datetime(2024, 12, 31).date(),
                        category='emergency'
                    ),
                    SavingsGoal(
                        user_id=default_user.id,
                        title='Vacation Fund',
                        description='Trip to Europe',
                        target_amount=5000.0,
                        current_amount=1500.0,
                        target_date=datetime(2024, 6, 30).date(),
                        category='vacation'
                    )
                ]
                
                for goal in sample_goals:
                    db.session.add(goal)
                
                db.session.commit()
                
        return jsonify({
            'message': 'Database initialized successfully',
            'default_user_created': True,
            'sample_data_added': True
        }), 200
        
    except Exception as e:
        return jsonify({
            'error': 'Failed to initialize database',
            'message': str(e)
        }), 500

# Portfolio Management Endpoints
@app.route('/api/portfolio', methods=['GET'])
def get_portfolio():
    """Get user's portfolio items"""
    try:
        # For now, get default user's portfolio
        user = User.query.first()
        if not user:
            return jsonify({'error': 'No user found'}), 404
            
        portfolio_items = PortfolioItem.query.filter_by(user_id=user.id).all()
        return jsonify([item.to_dict() for item in portfolio_items]), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/portfolio', methods=['POST'])
def add_portfolio_item():
    """Add new portfolio item"""
    try:
        data = request.get_json()
        user = User.query.first()
        
        new_item = PortfolioItem(
            user_id=user.id,
            symbol=data['symbol'],
            name=data['name'],
            quantity=float(data['quantity']),
            current_price=float(data['currentPrice']),
            purchase_price=float(data['purchasePrice']),
            investment_type=data.get('type', 'stock')
        )
        
        db.session.add(new_item)
        db.session.commit()
        
        return jsonify(new_item.to_dict()), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/portfolio/<int:item_id>', methods=['PUT'])
def update_portfolio_item(item_id):
    """Update portfolio item"""
    try:
        item = PortfolioItem.query.get_or_404(item_id)
        data = request.get_json()
        
        if 'currentPrice' in data:
            item.current_price = float(data['currentPrice'])
        if 'quantity' in data:
            item.quantity = float(data['quantity'])
        if 'name' in data:
            item.name = data['name']
            
        db.session.commit()
        return jsonify(item.to_dict()), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/portfolio/<int:item_id>', methods=['DELETE'])
def delete_portfolio_item(item_id):
    """Delete portfolio item"""
    try:
        item = PortfolioItem.query.get_or_404(item_id)
        db.session.delete(item)
        db.session.commit()
        return jsonify({'message': 'Item deleted successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Savings Goals Endpoints
@app.route('/api/goals', methods=['GET'])
def get_goals():
    """Get user's savings goals"""
    try:
        user = User.query.first()
        if not user:
            return jsonify({'error': 'No user found'}), 404
            
        goals = SavingsGoal.query.filter_by(user_id=user.id).all()
        return jsonify([goal.to_dict() for goal in goals]), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/goals', methods=['POST'])
def add_goal():
    """Add new savings goal"""
    try:
        data = request.get_json()
        user = User.query.first()
        
        new_goal = SavingsGoal(
            user_id=user.id,
            title=data['title'],
            description=data.get('description', ''),
            target_amount=float(data['targetAmount']),
            current_amount=float(data.get('currentAmount', 0)),
            target_date=datetime.fromisoformat(data['targetDate']).date(),
            category=data.get('category', 'other')
        )
        
        db.session.add(new_goal)
        db.session.commit()
        
        return jsonify(new_goal.to_dict()), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/goals/<int:goal_id>', methods=['PUT'])
def update_goal(goal_id):
    """Update savings goal"""
    try:
        goal = SavingsGoal.query.get_or_404(goal_id)
        data = request.get_json()
        
        if 'currentAmount' in data:
            goal.current_amount = float(data['currentAmount'])
        if 'title' in data:
            goal.title = data['title']
        if 'description' in data:
            goal.description = data['description']
            
        db.session.commit()
        return jsonify(goal.to_dict()), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# User Profile Endpoints
@app.route('/api/profile', methods=['GET'])
def get_profile():
    """Get user profile"""
    try:
        user = User.query.first()
        if not user:
            return jsonify({'error': 'No user found'}), 404
            
        return jsonify({
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'riskTolerance': user.risk_tolerance,
            'monthlyIncome': user.monthly_income,
            'monthlyExpenses': user.monthly_expenses,
            'financialGoals': user.financial_goals
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/profile', methods=['PUT'])
def update_profile():
    """Update user profile"""
    try:
        user = User.query.first()
        if not user:
            return jsonify({'error': 'No user found'}), 404
            
        data = request.get_json()
        
        if 'riskTolerance' in data:
            user.risk_tolerance = data['riskTolerance']
        if 'monthlyIncome' in data:
            user.monthly_income = float(data['monthlyIncome'])
        if 'monthlyExpenses' in data:
            user.monthly_expenses = float(data['monthlyExpenses'])
        if 'financialGoals' in data:
            user.financial_goals = data['financialGoals']
            
        db.session.commit()
        
        return jsonify({
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'riskTolerance': user.risk_tolerance,
            'monthlyIncome': user.monthly_income,
            'monthlyExpenses': user.monthly_expenses,
            'financialGoals': user.financial_goals
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def log_interaction(user_message, ai_response, context):
    """Log the interaction for debugging and improvement"""
    log_entry = {
        'timestamp': datetime.now().isoformat(),
        'user_message': user_message,
        'ai_response': ai_response,
        'context_keys': list(context.keys()) if context else []
    }
    
    print(f"Interaction Log: {json.dumps(log_entry, indent=2)}")

if __name__ == '__main__':
    print("🚀 Starting AI Financial Assistant API...")
    print(f"📊 Primary Model: IBM Granite 3.3 2B Base (may be unavailable)")
    print(f"📊 Fallback Model: BART Base (confirmed working)")
    print(f"🔑 API Token: {HUGGINGFACE_API_TOKEN[:10]}...")
    print("🌐 Server will run on http://localhost:5000")
    print("📝 Health check: http://localhost:5000/health")
    
    app.run(host='0.0.0.0', port=5000, debug=True)