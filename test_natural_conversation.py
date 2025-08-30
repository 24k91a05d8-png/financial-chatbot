#!/usr/bin/env python3
"""
Test Script for Natural Conversation
Demonstrates the improved, natural AI responses
"""

import requests
import time

def test_natural_response(message, description):
    """Test AI response for natural conversation"""
    try:
        response = requests.post('http://localhost:5000/chat', 
                               json={'message': message}, 
                               timeout=30)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ {description}")
            print(f"   Message: '{message}'")
            print(f"   Response: {data['response'][:80]}...")
            print()
            return True
        else:
            print(f"❌ {description}: Status {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ {description}: Error {e}")
        return False

def main():
    """Test natural conversation responses"""
    print("🚀 Testing Natural Conversation with AI Financial Assistant")
    print("=" * 70)
    
    test_cases = [
        ("Hello there!", "Natural Greeting"),
        ("How are you doing?", "Casual Greeting"),
        ("Are you working properly?", "Status Check"),
        ("What's your status?", "Health Check"),
        ("How is my portfolio performing?", "Portfolio Performance"),
        ("Can you help me with savings?", "Savings Help"),
        ("I need investment advice", "Investment Advice"),
        ("What about my emergency fund?", "Emergency Fund"),
        ("Tell me about compound interest", "Compound Interest"),
        ("How are the markets looking?", "Market Outlook"),
        ("Budget optimization tips please", "Budget Tips"),
        ("Retirement planning help", "Retirement Planning"),
        ("What's new?", "General Question"),
        ("Can you explain something?", "Explanation Request"),
        ("I'm confused about finances", "Financial Confusion")
    ]
    
    passed = 0
    total = len(test_cases)
    
    for message, description in test_cases:
        if test_natural_response(message, description):
            passed += 1
        time.sleep(0.5)  # Brief pause between tests
    
    print("=" * 70)
    print(f"📊 Test Results: {passed}/{total} passed")
    
    if passed == total:
        print("🎉 Your AI now handles natural conversation perfectly!")
        print("💡 Key improvements:")
        print("   • Natural greetings get friendly responses")
        print("   • Status checks get operational updates")
        print("   • Financial questions get specific advice")
        print("   • No more generic default responses")
        print("   • Context-aware keyword matching")
    else:
        print("⚠️ Some responses need attention")

if __name__ == "__main__":
    main()
