# Environment Setup Instructions

## 🛠️ Backend Environment Setup

### 1. Create `.env` file in backend directory

```bash
cd backend
cp .env.example .env
```

### 2. Edit `.env` with your credentials

```env
# Required: Get from https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your_actual_gemini_api_key_here

# Optional: Backend server port
PORT=5000

# Optional: Environment
NODE_ENV=development
```

### 3. Install & Run Backend

```bash
npm install
npm run dev
```

**Expected output:**
```
🚀 YouTube AI Learning Assistant backend running on port 5000
```

---

## 🎨 Frontend Environment Setup

### 1. Create `.env` file in frontend directory (optional)

```bash
cd frontend
touch .env.local
```

### 2. Edit `.env.local` (optional)

```env
# This is optional - frontend auto-detects backend on localhost:5000
VITE_API_URL=http://localhost:5000/api
```

### 3. Install & Run Frontend

```bash
npm install
npm run dev
```

**Expected output:**
```
  VITE v5.0.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## 🔐 Getting Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Choose "Create API key in new project"
4. Copy the generated key
5. Paste into backend `.env` file

---

## ✅ Verification Checklist

- [ ] Backend `.env` created with valid `GEMINI_API_KEY`
- [ ] Backend runs on http://localhost:5000
- [ ] Frontend runs on http://localhost:5173
- [ ] Can access http://localhost:5173 in browser
- [ ] Can paste YouTube URL and click "Analyze Video"

---

## 📦 Dependencies Installed

### Backend
- express (web framework)
- cors (cross-origin requests)
- dotenv (environment variables)
- youtube-transcript (transcript extraction)
- @google/generative-ai (Gemini API)
- axios (HTTP requests)

### Frontend
- react (UI library)
- react-router-dom (routing)
- axios (HTTP client)
- react-markdown (markdown rendering)
- reactflow (visualizations)
- tailwindcss (styling)

---

## 🚀 Production Deployment

### Backend Deployment (Render.com example)

1. Push code to GitHub
2. Create new service on render.com
3. Connect GitHub repository
4. Set environment variables:
   - `GEMINI_API_KEY` = your key
   - `NODE_ENV` = production
5. Deploy!

### Frontend Deployment (Vercel example)

1. Push code to GitHub
2. Import project on vercel.com
3. Set environment variables:
   - `VITE_API_URL` = https://your-backend.render.com/api
4. Deploy!

---

That's it! Happy building! 🎉
