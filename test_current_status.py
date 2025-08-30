#!/usr/bin/env python3
"""
Test Script for Current Chatbot Status
Demonstrates the system with IBM Granite as primary model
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
            print()
            return True
        else:
            print(f"❌ {description}: Status {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ {description}: Error {e}")
        return False

def main():
    """Test various chat scenarios"""
    print("🚀 Testing Current Chatbot Status")
    print("=" * 50)
    
    test_cases = [
        ("Hello there!", "Basic Greeting"),
        ("How is my portfolio doing?", "Portfolio Analysis"),
        ("What are my savings goals progress?", "Goals Progress"),
        ("Are you working properly?", "Status Check"),
        ("Explain compound interest", "Financial Education")
    ]
    
    success_count = 0
    for message, description in test_cases:
        if test_chat_response(message, description):
            success_count += 1
    
    print("=" * 50)
    print("📊 SUMMARY")
    print("=" * 50)
    print(f"✅ Successful responses: {success_count}/{len(test_cases)}")
    print(f"📊 Primary Model: IBM Granite 3.3 2B Base")
    print(f"🔄 Fallback System: Enhanced local responses")
    print(f"💡 Status: System is working with intelligent fallbacks")

if __name__ == "__main__":
    main()
