#!/usr/bin/env python3
"""
Startup script for IBM Granite Financial Assistant Backend
"""

import subprocess
import sys
import time
import requests
from pathlib import Path

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 or higher is required")
        print(f"Current version: {sys.version}")
        return False
    print(f"✅ Python {sys.version.split()[0]} detected")
    return True

def install_requirements():
    """Install required packages"""
    print("📦 Installing required packages...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("✅ Requirements installed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Failed to install requirements: {e}")
        return False

def check_api_token():
    """Check if the Hugging Face API token is valid"""
    print("🔑 Checking API token...")
    token = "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"
    
    try:
        response = requests.get(
            "https://api-inference.huggingface.co/models/ibm-granite/granite-3.3-2b-base",
            headers={"Authorization": f"Bearer {token}"},
            timeout=10
        )
        
        if response.status_code == 200:
            print("✅ API token is valid")
            return True
        else:
            print(f"⚠️ API token check returned status {response.status_code}")
            return True  # Continue anyway
    except Exception as e:
        print(f"⚠️ Could not verify API token: {e}")
        print("Continuing anyway...")
        return True

def start_backend():
    """Start the Flask backend server"""
    print("🚀 Starting backend server...")
    try:
        # Start the Flask app
        subprocess.run([sys.executable, "chatbot_api.py"])
    except KeyboardInterrupt:
        print("\n🛑 Backend stopped by user")
    except Exception as e:
        print(f"❌ Backend error: {e}")

def main():
    """Main startup function"""
    print("=" * 60)
    print("🤖 IBM Granite Financial Assistant Backend")
    print("=" * 60)
    
    # Check Python version
    if not check_python_version():
        sys.exit(1)
    
    # Check if requirements.txt exists
    if not Path("requirements.txt").exists():
        print("❌ requirements.txt not found")
        sys.exit(1)
    
    # Install requirements
    if not install_requirements():
        sys.exit(1)
    
    # Check API token
    check_api_token()
    
    print("\n" + "=" * 60)
    print("🎯 Backend is ready to start!")
    print("📱 Frontend will connect to: http://localhost:5000")
    print("🔍 Health check: http://localhost:5000/health")
    print("=" * 60)
    
    # Start the backend
    start_backend()

if __name__ == "__main__":
    main()
