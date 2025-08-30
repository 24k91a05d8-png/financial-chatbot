#!/usr/bin/env python3
"""
Test script for IBM Granite AI integration
"""

import requests
import json
import time

def test_ai_chat():
    """Test the AI chat functionality"""
    print("🧪 Testing AI Chat Integration")
    print("=" * 50)
    
    # Test questions
    test_questions = [
        "What is compound interest?",
        "How should I diversify my portfolio?",
        "What's a good emergency fund amount?",
        "Explain the 50/30/20 budgeting rule"
    ]
    
    for i, question in enumerate(test_questions, 1):
        print(f"\n📝 Test {i}: {question}")
        print("-" * 30)
        
        try:
            response = requests.post(
                'http://localhost:5000/chat',
                json={
                    'message': question,
                    'context': {
                        'portfolio': [
                            {'name': 'Apple Inc', 'symbol': 'AAPL', 'quantity': 10, 'currentPrice': 150.0}
                        ],
                        'goals': [
                            {'title': 'Emergency Fund', 'currentAmount': 5000, 'targetAmount': 10000}
                        ]
                    }
                },
                timeout=30
            )
            
            if response.status_code == 200:
                data = response.json()
                print(f"✅ Response: {data.get('response', 'No response')[:100]}...")
                print(f"⏰ Timestamp: {data.get('timestamp', 'N/A')}")
                print(f"🤖 Model: {data.get('model', 'N/A')}")
            else:
                print(f"❌ Error: {response.status_code} - {response.text}")
                
        except requests.exceptions.ConnectionError:
            print("❌ Could not connect to backend. Is it running?")
            break
        except Exception as e:
            print(f"❌ Error: {e}")
        
        time.sleep(1)  # Small delay between requests

def test_health_endpoint():
    """Test the health check endpoint"""
    print("\n🏥 Testing Health Endpoint")
    print("-" * 30)
    
    try:
        response = requests.get('http://localhost:5000/health', timeout=10)
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Status: {data.get('status', 'Unknown')}")
            print(f"🤖 Model: {data.get('model', 'Unknown')}")
            print(f"⏰ Timestamp: {data.get('timestamp', 'Unknown')}")
        else:
            print(f"❌ Health check failed: {response.status_code}")
            
    except requests.exceptions.ConnectionError:
        print("❌ Backend not accessible")
    except Exception as e:
        print(f"❌ Error: {e}")

def main():
    """Main test function"""
    print("🚀 IBM Granite AI Integration Test")
    print("=" * 50)
    print("Make sure the backend is running on http://localhost:5000")
    print()
    
    # Test health endpoint first
    test_health_endpoint()
    
    # Test AI chat functionality
    test_ai_chat()
    
    print("\n" + "=" * 50)
    print("🎯 Test completed!")
    print("Check the responses above to verify AI integration")

if __name__ == "__main__":
    main()
