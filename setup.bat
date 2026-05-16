@echo off
REM 🎬 YouTube AI Learning Assistant - Complete Setup Script (Windows)
REM This script sets up the entire project and gets it running

echo.
echo 🚀 YouTube AI Learning Assistant - Setup
echo ==========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js version: %NODE_VERSION%
echo.

REM Create .env file for backend if it doesn't exist
if not exist "backend\.env" (
    echo 📝 Creating backend\.env file...
    (
        echo # ⚠️ GET YOUR API KEY FROM: https://aistudio.google.com/app/apikey
        echo GEMINI_API_KEY=your_gemini_api_key_here
        echo PORT=5000
        echo NODE_ENV=development
    ) > backend\.env
    echo ⚠️  Please edit backend\.env and add your Gemini API key
    echo.
)

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
cd ..
echo ✅ Backend dependencies installed
echo.

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
call npm install
cd ..
echo ✅ Frontend dependencies installed
echo.

REM Instructions
echo ==========================================
echo ✅ Setup Complete!
echo ==========================================
echo.
echo Next steps:
echo.
echo 1️⃣  Add Gemini API Key to backend\.env
echo    Get it from: https://aistudio.google.com/app/apikey
echo.
echo 2️⃣  Start Backend ^(Terminal 1^)
echo    cd backend
echo    npm run dev
echo.
echo 3️⃣  Start Frontend ^(Terminal 2^)
echo    cd frontend
echo    npm run dev
echo.
echo 4️⃣  Open Browser
echo    http://localhost:5173
echo.
echo 5️⃣  Paste YouTube URL and click Analyze
echo.
echo ==========================================
echo 📚 Read QUICKSTART.md for 5-minute guide
echo 📚 Read README.md for full documentation
echo ==========================================
pause
