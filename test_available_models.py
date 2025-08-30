#!/usr/bin/env python3
"""
Comprehensive Test for Available Hugging Face Models
Finding models that actually work for text generation
"""

import requests
import time

# Test various models that are likely to work
TEST_MODELS = [
    {
        "name": "GPT-2 (Text Generation)",
        "url": "https://api-inference.huggingface.co/models/gpt2",
        "description": "OpenAI's GPT-2 for text generation"
    },
    {
        "name": "DistilGPT2",
        "url": "https://api-inference.huggingface.co/models/distilgpt2",
        "description": "Faster, lighter GPT-2"
    },
    {
        "name": "T5 Small",
        "url": "https://api-inference.huggingface.co/models/t5-small",
        "description": "Google's T5 for text generation"
    },
    {
        "name": "BART Base",
        "url": "https://api-inference.huggingface.co/models/facebook/bart-base",
        "description": "Facebook's BART for text generation"
    },
    {
        "name": "Mistral 7B Instruct",
        "url": "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
        "description": "High-quality instruction model"
    }
]

def test_model(model_info):
    """Test if a model is working"""
    API_TOKEN = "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"
    
    headers = {
        "Authorization": f"Bearer {API_TOKEN}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "inputs": "Hello, how are you?",
        "parameters": {
            "max_new_tokens": 50,
            "temperature": 0.7,
            "do_sample": True
        }
    }
    
    try:
        print(f"\n🔍 Testing: {model_info['name']}")
        print(f"   URL: {model_info['url']}")
        
        response = requests.post(
            model_info['url'], 
            headers=headers, 
            json=payload, 
            timeout=30
        )
        
        if response.status_code == 200:
            data = response.json()
            print(f"   ✅ Status: 200 OK")
            print(f"   📊 Response type: {type(data)}")
            
            # Check if it's text generation or embeddings
            if isinstance(data, list) and len(data) > 0:
                if isinstance(data[0], (int, float)):
                    print(f"   ❌ Numerical embeddings (not suitable for chat)")
                    return False, model_info
                else:
                    print(f"   ✅ Text generation (suitable for chat)")
                    return True, model_info
            elif isinstance(data, dict):
                print(f"   ✅ Structured response (suitable for chat)")
                return True, model_info
            else:
                print(f"   ❓ Unknown format: {type(data)}")
                return False, model_info
        else:
            print(f"   ❌ Status: {response.status_code}")
            print(f"   📝 Error: {response.text[:100]}...")
            return False, model_info
            
    except Exception as e:
        print(f"   ❌ Exception: {e}")
        return False, model_info

def main():
    """Test all models and find working ones"""
    print("🚀 Testing Hugging Face Models for Chatbot")
    print("=" * 50)
    
    working_models = []
    
    for model in TEST_MODELS:
        success, model_info = test_model(model)
        if success:
            working_models.append(model_info)
    
    print("\n" + "=" * 50)
    print("📊 RESULTS SUMMARY")
    print("=" * 50)
    
    if working_models:
        print(f"✅ Found {len(working_models)} working models:")
        for i, model in enumerate(working_models, 1):
            print(f"   {i}. {model['name']}")
            print(f"      URL: {model['url']}")
            print(f"      Description: {model['description']}")
            print()
        
        print("🎯 RECOMMENDATION:")
        best_model = working_models[0]
        print(f"   Use {best_model['name']} as your primary model")
        print(f"   URL: {best_model['url']}")
    else:
        print("❌ No working models found!")
        print("   Your chatbot will rely on local fallback responses")
        print("   Consider checking your API token or Hugging Face status")

if __name__ == "__main__":
    main()
