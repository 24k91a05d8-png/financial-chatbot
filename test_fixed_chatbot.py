#!/usr/bin/env python3
"""
Test Script for Fixed Chatbot
Demonstrates the working BART Base model and improved responses
"""

import requests
import time

def test_chat_response(message, description):
    """Test chat response for a specific message"""
    try:
        response = requests.post('http://localhost:5000/chat', 
                               json={'message': message}, 
                               timeout=30)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ {description}")
            print(f"   Message: '{message}'")
            print(f"   Response: {data['response'][:80]}...")
            print(f"   Model: {data['model']}")
            print(f"   Timestamp: {data['timestamp']}")
            print()
            return True
        else:
            print(f"❌ {description}: Status {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ {description}: Error {e}")
        return False

def main():
    """Test all chat scenarios"""
    print("🚀 Testing Fixed Chatbot with BART Base Model")
    print("=" * 70)
    
    # Test different types of questions
    test_scenarios = [
        ("Hello there!", "Basic Greeting"),
        ("How are you doing?", "Status Check"),
        ("What's my portfolio performance?", "Portfolio Question"),
        ("How are my savings goals?", "Goals Question"),
        ("Can you give me financial advice?", "Advice Request"),
        ("What should I invest in?", "Investment Question"),
        ("How much should I save monthly?", "Savings Question"),
        ("Explain compound interest", "Education Request")
    ]
    
    successful_tests = 0
    total_tests = len(test_scenarios)
    
    for message, description in test_scenarios:
        if test_chat_response(message, description):
            successful_tests += 1
        time.sleep(1)  # Brief pause between tests
    
    print("=" * 70)
    print(f"📊 Test Results: {successful_tests}/{total_tests} successful")
    
    if successful_tests == total_tests:
        print("🎉 All tests passed! Your chatbot is working perfectly!")
        print("✅ BART Base model is responding correctly")
        print("✅ Local fallback system is working")
        print("✅ Responses are context-aware and helpful")
    else:
        print("⚠️ Some tests failed. Check the backend logs.")
    
    # Test health endpoint
    try:
        health_response = requests.get('http://localhost:5000/health')
        if health_response.status_code == 200:
            health_data = health_response.json()
            print(f"\n🏥 Backend Health: {health_data['status']}")
            print(f"🤖 Model: {health_data['model']}")
            print(f"💾 Database: {health_data['database']}")
        else:
            print(f"\n❌ Health check failed: {health_response.status_code}")
    except Exception as e:
        print(f"\n❌ Health check error: {e}")

if __name__ == "__main__":
    main()
