#!/usr/bin/env python3
"""
Test Script for IBM Granite Model
Understanding the response format and fixing the issue
"""

import requests
import json

# Test IBM Granite directly
def test_ibm_granite():
    """Test IBM Granite model directly to understand response format"""
    
    API_TOKEN = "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"
    MODEL_URL = "https://api-inference.huggingface.co/models/ibm-granite/granite-3.3-2b-base"
    
    headers = {
        "Authorization": f"Bearer {API_TOKEN}",
        "Content-Type": "application/json"
    }
    
    # Test different prompt formats
    test_prompts = [
        "Hello, how are you?",
        "What is 2+2?",
        "Explain compound interest",
        "Hello! How are you doing today?"
    ]
    
    for prompt in test_prompts:
        print(f"\n🔍 Testing prompt: '{prompt}'")
        
        payload = {
            "inputs": prompt,
            "parameters": {
                "max_new_tokens": 100,
                "temperature": 0.7,
                "do_sample": True
            }
        }
        
        try:
            response = requests.post(MODEL_URL, headers=headers, json=payload, timeout=30)
            print(f"Status: {response.status_code}")
            
            if response.status_code == 200:
                data = response.json()
                print(f"Response type: {type(data)}")
                print(f"Response: {data}")
                
                # Check if it's embeddings or text
                if isinstance(data, list) and len(data) > 0:
                    if isinstance(data[0], (int, float)):
                        print("❌ This appears to be numerical embeddings, not text generation")
                    else:
                        print("✅ This appears to be text generation")
                elif isinstance(data, dict):
                    print("✅ This appears to be a structured response")
                else:
                    print(f"❓ Unknown response format: {type(data)}")
            else:
                print(f"Error: {response.text}")
                
        except Exception as e:
            print(f"Exception: {e}")

if __name__ == "__main__":
    test_ibm_granite()
