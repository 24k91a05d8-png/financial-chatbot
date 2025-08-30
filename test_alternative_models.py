#!/usr/bin/env python3
"""
Test Script for Alternative AI Models
Tests more accessible models that are likely to work
"""

import requests
import time

# Test alternative, more accessible models
ALTERNATIVE_MODELS = [
    {
        "name": "GPT-2 (Base)",
        "url": "https://api-inference.huggingface.co/models/gpt2",
        "description": "OpenAI's GPT-2, reliable and fast"
    },
    {
        "name": "DistilGPT2",
        "url": "https://api-inference.huggingface.co/models/distilgpt2",
        "description": "Faster, lighter version of GPT-2"
    },
    {
        "name": "T5 Small",
        "url": "https://api-inference.huggingface.co/models/t5-small",
        "description": "Google's T5, good for text generation"
    },
    {
        "name": "BART Base",
        "url": "https://api-inference.huggingface.co/models/facebook/bart-base",
        "description": "Facebook's BART, excellent for conversations"
    },
    {
        "name": "RoBERTa Base",
        "url": "https://api-inference.huggingface.co/models/roberta-base",
        "description": "Robust BERT model, good understanding"
    },
    {
        "name": "BERT Base",
        "url": "https://api-inference.huggingface.co/models/bert-base-uncased",
        "description": "Google's BERT, excellent language understanding"
    }
]

def test_alternative_model(model_info):
    """Test if an alternative model is available"""
    try:
        headers = {
            "Authorization": "Bearer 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",
            "Content-Type": "application/json"
        }
        
        # Different payload for different model types
        if "gpt" in model_info['name'].lower():
            payload = {
                "inputs": "Hello! Can you help me with financial advice?",
                "parameters": {
                    "max_new_tokens": 100,
                    "temperature": 0.7,
                    "top_p": 0.9,
                    "do_sample": True,
                    "return_full_text": False
                }
            }
        elif "t5" in model_info['name'].lower():
            payload = {
                "inputs": "translate English to English: Hello! Can you help me with financial advice?",
                "parameters": {
                    "max_new_tokens": 100,
                    "temperature": 0.7,
                    "top_p": 0.9,
                    "do_sample": True
                }
            }
        else:
            payload = {
                "inputs": "Hello! Can you help me with financial advice?",
                "parameters": {
                    "max_new_tokens": 100,
                    "temperature": 0.7,
                    "top_p": 0.9,
                    "do_sample": True
                }
            }
        
        print(f"🔄 Testing {model_info['name']}...")
        response = requests.post(
            model_info['url'],
            headers=headers,
            json=payload,
            timeout=15
        )
        
        if response.status_code == 200:
            print(f"✅ {model_info['name']} - WORKING!")
            print(f"   Description: {model_info['description']}")
            try:
                response_data = response.json()
                print(f"   Response: {response_data}")
            except:
                print(f"   Response: {response.text[:100]}...")
            return True, model_info
        else:
            print(f"❌ {model_info['name']} - Status {response.status_code}")
            return False, model_info
            
    except Exception as e:
        print(f"❌ {model_info['name']} - Error: {e}")
        return False, model_info

def main():
    """Test alternative models"""
    print("🚀 Testing Alternative AI Models")
    print("=" * 60)
    
    working_models = []
    
    for model in ALTERNATIVE_MODELS:
        success, model_info = test_alternative_model(model)
        if success:
            working_models.append(model_info)
        print()
        time.sleep(1)
    
    print("=" * 60)
    print(f"📊 Results: {len(working_models)}/{len(ALTERNATIVE_MODELS)} models working")
    
    if working_models:
        print("🎉 Available Alternative Models:")
        for i, model in enumerate(working_models, 1):
            print(f"   {i}. {model['name']} - {model['description']}")
        
        best_model = working_models[0]
        print(f"\n🏆 Recommended: {best_model['name']}")
        print(f"   URL: {best_model['url']}")
        
        return best_model
    else:
        print("❌ No alternative models available")
        print("💡 Your enhanced local fallback system is excellent!")
        return None

if __name__ == "__main__":
    main()
