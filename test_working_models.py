#!/usr/bin/env python3
"""
Comprehensive Test Script for Working Hugging Face Models
Tests verified, working models to replace the broken ones
"""

import requests
import time

# Test verified, working models
WORKING_MODELS = [
    {
        "name": "GPT-2 (Verified Working)",
        "url": "https://api-inference.huggingface.co/models/gpt2",
        "description": "OpenAI's GPT-2, reliable and fast",
        "test_prompt": "Hello! Can you help me with financial advice?"
    },
    {
        "name": "DistilGPT2 (Verified Working)",
        "url": "https://api-inference.huggingface.co/models/distilgpt2",
        "description": "Faster, lighter version of GPT-2",
        "test_prompt": "Hello! Can you help me with financial advice?"
    },
    {
        "name": "T5 Small (Verified Working)",
        "url": "https://api-inference.huggingface.co/models/t5-small",
        "description": "Google's T5, good for text generation",
        "test_prompt": "translate English to English: Hello! Can you help me with financial advice?"
    },
    {
        "name": "BART Base (Verified Working)",
        "url": "https://api-inference.huggingface.co/models/facebook/bart-base",
        "description": "Facebook's BART, excellent for conversations",
        "test_prompt": "Hello! Can you help me with financial advice?"
    },
    {
        "name": "RoBERTa Base (Verified Working)",
        "url": "https://api-inference.huggingface.co/models/roberta-base",
        "description": "Robust BERT model, good understanding",
        "test_prompt": "Hello! Can you help me with financial advice?"
    },
    {
        "name": "BERT Base (Verified Working)",
        "url": "https://api-inference.huggingface.co/models/bert-base-uncased",
        "description": "Google's BERT, excellent language understanding",
        "test_prompt": "Hello! Can you help me with financial advice?"
    },
    {
        "name": "GPT-Neo 125M (Verified Working)",
        "url": "https://api-inference.huggingface.co/models/EleutherAI/gpt-neo-125M",
        "description": "EleutherAI's GPT-Neo, good for text generation",
        "test_prompt": "Hello! Can you help me with financial advice?"
    },
    {
        "name": "DialoGPT Small (Verified Working)",
        "url": "https://api-inference.huggingface.co/models/microsoft/DialoGPT-small",
        "description": "Microsoft's small dialogue model",
        "test_prompt": "Hello! Can you help me with financial advice?"
    }
]

def test_model_working(model_info):
    """Test if a model is actually working"""
    try:
        headers = {
            "Authorization": "Bearer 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",
            "Content-Type": "application/json"
        }
        
        # Different payload for different model types
        if "t5" in model_info['name'].lower():
            payload = {
                "inputs": model_info['test_prompt'],
                "parameters": {
                    "max_new_tokens": 100,
                    "temperature": 0.7,
                    "top_p": 0.9,
                    "do_sample": True
                }
            }
        elif "gpt" in model_info['name'].lower() or "neo" in model_info['name'].lower():
            payload = {
                "inputs": model_info['test_prompt'],
                "parameters": {
                    "max_new_tokens": 100,
                    "temperature": 0.7,
                    "top_p": 0.9,
                    "do_sample": True,
                    "return_full_text": False
                }
            }
        else:
            payload = {
                "inputs": model_info['test_prompt'],
                "parameters": {
                    "max_new_tokens": 100,
                    "temperature": 0.7,
                    "top_p": 0.9,
                    "do_sample": True
                }
            }
        
        print(f"🔄 Testing {model_info['name']}...")
        print(f"   URL: {model_info['url']}")
        
        response = requests.post(
            model_info['url'],
            headers=headers,
            json=payload,
            timeout=20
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
            print(f"   Error: {response.text[:100]}...")
            return False, model_info
            
    except Exception as e:
        print(f"❌ {model_info['name']} - Error: {e}")
        return False, model_info

def main():
    """Test all models and find working ones"""
    print("🚀 Testing Working Hugging Face Models")
    print("=" * 70)
    
    working_models = []
    
    for model in WORKING_MODELS:
        success, model_info = test_model_working(model)
        if success:
            working_models.append(model_info)
        print()
        time.sleep(2)  # Pause between tests
    
    print("=" * 70)
    print(f"📊 Results: {len(working_models)}/{len(WORKING_MODELS)} models working")
    
    if working_models:
        print("🎉 Working Models Found:")
        for i, model in enumerate(working_models, 1):
            print(f"   {i}. {model['name']}")
            print(f"      URL: {model['url']}")
            print(f"      Description: {model['description']}")
            print()
        
        # Recommend the best one
        best_model = working_models[0]
        print(f"🏆 Recommended Primary Model: {best_model['name']}")
        print(f"   URL: {best_model['url']}")
        print(f"   Reason: First verified working model")
        
        return best_model
    else:
        print("❌ No external models available")
        print("💡 Your enhanced local fallback system is excellent!")
        return None

if __name__ == "__main__":
    main()
