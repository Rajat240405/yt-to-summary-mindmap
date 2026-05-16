#!/bin/bash

# 🎬 YouTube AI Learning Assistant - Complete Setup Script
# This script sets up the entire project and gets it running

echo "🚀 YouTube AI Learning Assistant - Setup"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Create .env file for backend if it doesn't exist
if [ ! -f "backend/.env" ]; then
    echo "📝 Creating backend/.env file..."
    cat > backend/.env << 'EOF'
# ⚠️ GET YOUR API KEY FROM: https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
NODE_ENV=development
EOF
    echo "⚠️  Please edit backend/.env and add your Gemini API key"
    echo ""
fi

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..
echo "✅ Backend dependencies installed"
echo ""

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..
echo "✅ Frontend dependencies installed"
echo ""

# Instructions
echo "=========================================="
echo "✅ Setup Complete!"
echo "=========================================="
echo ""
echo "Next steps:"
echo ""
echo "1️⃣  Add Gemini API Key to backend/.env"
echo "   Get it from: https://aistudio.google.com/app/apikey"
echo ""
echo "2️⃣  Start Backend (Terminal 1)"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "3️⃣  Start Frontend (Terminal 2)"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "4️⃣  Open Browser"
echo "   http://localhost:5173"
echo ""
echo "5️⃣  Paste YouTube URL and click Analyze"
echo ""
echo "=========================================="
echo "📚 Read QUICKSTART.md for 5-minute guide"
echo "📚 Read README.md for full documentation"
echo "=========================================="
