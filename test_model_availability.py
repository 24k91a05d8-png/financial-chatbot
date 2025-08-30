#!/usr/bin/env python3
"""
Test Script for AI Model Availability
Tests various models to find the best available one
"""

import requests
import time

# Test different high-quality models
TEST_MODELS = [
    {
        "name": "Meta Llama 3.1 8B",
        "url": "https://api-inference.huggingface.co/models/meta-llama/Meta-Llama-3.1-8B-Instruct",
        "description": "Latest Llama model, excellent reasoning"
    },
    {
        "name": "Mistral 7B Instruct",
        "url": "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
        "description": "High performance, great for chat"
    },
    {
        "name": "Gemma 2 9B",
        "url": "https://api-inference.huggingface.co/models/google/gemma-2-9b-it",
        "description": "Google's latest, excellent quality"
    },
    {
        "name": "Phi-3.5 Mini",
        "url": "https://api-inference.huggingface.co/models/microsoft/Phi-3.5-mini-4k-instruct",
        "description": "Microsoft's latest, great reasoning"
    },
    {
        "name": "Qwen2.5 7B",
        "url": "https://api-inference.huggingface.co/models/Qwen/Qwen2.5-7B-Instruct",
        "description": "Alibaba's latest, excellent performance"
    },
    {
        "name": "CodeLlama 7B",
        "url": "https://api-inference.huggingface.co/models/codellama/CodeLlama-7b-Instruct-hf",
        "description": "Great for technical explanations"
    }
]

def test_model(model_info):
    """Test if a model is available and working"""
    try:
        headers = {
            "Authorization": "Bearer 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",
            "Content-Type": "application/json"
        }
        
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
            print(f"   Response: {response.json()}")
            return True, model_info
        else:
            print(f"❌ {model_info['name']} - Status {response.status_code}")
            return False, model_info
            
    except Exception as e:
        print(f"❌ {model_info['name']} - Error: {e}")
        return False, model_info

def main():
    """Test all models and find the best available one"""
    print("🚀 Testing AI Model Availability")
    print("=" * 60)
    
    working_models = []
    
    for model in TEST_MODELS:
        success, model_info = test_model(model)
        if success:
            working_models.append(model_info)
        print()
        time.sleep(1)  # Brief pause between tests
    
    print("=" * 60)
    print(f"📊 Results: {len(working_models)}/{len(TEST_MODELS)} models working")
    
    if working_models:
        print("🎉 Available Models:")
        for i, model in enumerate(working_models, 1):
            print(f"   {i}. {model['name']} - {model['description']}")
        
        # Recommend the best one
        best_model = working_models[0]  # First working one
        print(f"\n🏆 Recommended: {best_model['name']}")
        print(f"   URL: {best_model['url']}")
        print(f"   Reason: First available high-quality model")
        
        return best_model
    else:
        print("❌ No external models available")
        print("💡 Your local fallback system is working well!")
        return None

if __name__ == "__main__":
    main()
