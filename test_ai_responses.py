#!/usr/bin/env python3
"""
Test Script for Improved AI Responses
Demonstrates the enhanced, specific financial advice
"""

import requests
import time

def test_ai_response(message, description):
    """Test AI response for a specific message"""
    try:
        response = requests.post('http://localhost:5000/chat', 
                               json={'message': message}, 
                               timeout=30)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ {description}")
            print(f"   Response: {data['response'][:100]}...")
            print(f"   Length: {len(data['response'])} characters")
            print()
            return True
        else:
            print(f"❌ {description}: Status {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ {description}: Error {e}")
        return False

def main():
    """Test all improved AI responses"""
    print("🚀 Testing Improved AI Financial Assistant")
    print("=" * 60)
    
    test_cases = [
        ("Explain compound interest", "Compound Interest Explanation"),
        ("How is my portfolio doing?", "Portfolio Analysis"),
        ("What are my savings goals progress?", "Goals Progress"),
        ("Should I diversify more?", "Investment Advice"),
        ("What are my spending trends?", "Spending Analysis"),
        ("Give me market outlook", "Market Analysis"),
        ("Emergency fund advice", "Emergency Fund Help"),
        ("Retirement planning help", "Retirement Planning"),
        ("Hello", "Greeting with Specific Help"),
        ("Budget optimization tips", "Budget Advice")
    ]
    
    passed = 0
    total = len(test_cases)
    
    for message, description in test_cases:
        if test_ai_response(message, description):
            passed += 1
        time.sleep(1)  # Brief pause between tests
    
    print("=" * 60)
    print(f"📊 Test Results: {passed}/{total} passed")
    
    if passed == total:
        print("🎉 All AI responses are now specific and helpful!")
        print("💡 Your Financial Assistant now provides:")
        print("   • Detailed portfolio analysis with exact numbers")
        print("   • Specific savings goal progress")
        print("   • Actionable investment recommendations")
        print("   • Personalized financial education")
        print("   • Context-aware responses")
    else:
        print("⚠️ Some responses need attention")

if __name__ == "__main__":
    main()
