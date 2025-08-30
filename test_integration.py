#!/usr/bin/env python3
"""
Integration Test Script for Financial Assistant
Tests frontend, backend, and database connectivity
"""

import requests
import time
import json

def test_backend_health():
    """Test backend health endpoint"""
    try:
        response = requests.get('http://localhost:5000/health', timeout=10)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Backend Health: {data['status']}")
            print(f"   Database: {data['database']}")
            print(f"   Model: {data['model']}")
            return True
        else:
            print(f"❌ Backend Health: Status {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Backend Health Error: {e}")
        return False

def test_frontend_access():
    """Test frontend accessibility"""
    try:
        response = requests.get('http://localhost:5174', timeout=10)
        if response.status_code == 200:
            print("✅ Frontend: Accessible")
            return True
        else:
            print(f"❌ Frontend: Status {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Frontend Error: {e}")
        return False

def test_chat_api():
    """Test chat API functionality"""
    try:
        # Test with short timeout first
        response = requests.post('http://localhost:5000/chat', 
                               json={'message': 'Hello'}, 
                               timeout=15)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Chat API: Working (15s timeout)")
            print(f"   Response: {data['response'][:60]}...")
            return True
        else:
            print(f"❌ Chat API: Status {response.status_code}")
            return False
    except requests.exceptions.Timeout:
        print("⚠️  Chat API: 15s timeout, trying with 30s...")
        try:
            response = requests.post('http://localhost:5000/chat', 
                                   json={'message': 'Hello'}, 
                                   timeout=30)
            if response.status_code == 200:
                data = response.json()
                print(f"✅ Chat API: Working (30s timeout)")
                print(f"   Response: {data['response'][:60]}...")
                return True
            else:
                print(f"❌ Chat API: Status {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ Chat API Error (30s): {e}")
            return False
    except Exception as e:
        print(f"❌ Chat API Error: {e}")
        return False

def test_database_apis():
    """Test database API endpoints"""
    endpoints = [
        ('/api/portfolio', 'Portfolio API'),
        ('/api/goals', 'Goals API'),
        ('/api/profile', 'Profile API')
    ]
    
    all_working = True
    for endpoint, name in endpoints:
        try:
            response = requests.get(f'http://localhost:5000{endpoint}', timeout=10)
            if response.status_code == 200:
                data = response.json()
                print(f"✅ {name}: Working ({len(data)} items)")
            else:
                print(f"❌ {name}: Status {response.status_code}")
                all_working = False
        except Exception as e:
            print(f"❌ {name} Error: {e}")
            all_working = False
    
    return all_working

def main():
    """Run all integration tests"""
    print("🚀 Financial Assistant Integration Test")
    print("=" * 50)
    
    tests = [
        ("Backend Health", test_backend_health),
        ("Frontend Access", test_frontend_access),
        ("Chat API", test_chat_api),
        ("Database APIs", test_database_apis)
    ]
    
    results = {}
    for test_name, test_func in tests:
        print(f"\n🔍 Testing {test_name}...")
        results[test_name] = test_func()
        time.sleep(1)  # Brief pause between tests
    
    print("\n" + "=" * 50)
    print("📊 Test Results Summary:")
    
    passed = sum(results.values())
    total = len(results)
    
    for test_name, result in results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"   {test_name}: {status}")
    
    print(f"\n🎯 Overall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All systems are working correctly!")
        print("   Frontend: http://localhost:5174")
        print("   Backend:  http://localhost:5000")
    else:
        print("⚠️  Some issues detected. Check the logs above.")

if __name__ == "__main__":
    main()
