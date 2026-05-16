# ⚡ Quick Start (5 Minutes)

The entire YouTube AI Learning Assistant is ready to go. Here's how to start building:

---

## 📦 What You Have

A **complete, production-ready full-stack application** including:

- ✅ Express backend with Gemini API integration
- ✅ React frontend with modern UI
- ✅ YouTube transcript extraction
- ✅ AI content generation (summary, notes, flashcards, quiz, mindmap)
- ✅ RAG-powered intelligent chat
- ✅ Vector embeddings for semantic search
- ✅ Modular, scalable architecture
- ✅ Error handling & validation

All files are created. No scaffolding needed. **Just configure and run.**

---

## 🔑 Step 1: Get API Key (1 min)

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key
4. Create `backend/.env`:
   ```env
   GEMINI_API_KEY=your_key_here
   PORT=5000
   NODE_ENV=development
   ```

---

## 🚀 Step 2: Run Backend (1 min)

```bash
cd backend
npm install
npm run dev
```

You should see:
```
🚀 YouTube AI Learning Assistant backend running on port 5000
```

---

## 🎨 Step 3: Run Frontend (1 min)

In a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

You should see:
```
➜  Local:   http://localhost:5173/
```

---

## ✅ Step 4: Test It (2 min)

1. Open http://localhost:5173 in browser
2. Paste any YouTube URL (e.g., `https://youtu.be/dQw4w9WgXcQ`)
3. Click "Analyze Video"
4. Wait 1-2 minutes for processing
5. Explore Summary, Notes, Flashcards, Quiz, Mindmap
6. Use floating chat to ask questions

---

## 🎯 Done!

The application is fully functional. Now you can:

- **Customize** – Edit prompts in `backend/ai/geminiService.js`
- **Deploy** – Push to Vercel (frontend) + Render/Railway (backend)
- **Enhance** – Add features, improve UI, add auth
- **Scale** – Upgrade to ChromaDB, add database, etc.

---

## 📚 Read Next

- [SETUP.md](./SETUP.md) – Detailed setup & environment guide
- [README.md](./README.md) – Full documentation & features
- [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md) – Architecture & code explanation

---

## ⚙️ Folder Structure

```
youtube summary/
├── frontend/        ← React app (http://localhost:5173)
├── backend/         ← Express server (http://localhost:5000)
├── README.md        ← Full documentation
├── SETUP.md         ← Environment setup
└── IMPLEMENTATION_GUIDE.md  ← Architecture explanation
```

---

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| Backend won't start | Check `.env` has `GEMINI_API_KEY` |
| "No transcript found" | Video might have captions disabled, try another |
| Frontend can't connect | Ensure backend runs on port 5000 |
| Gemini API errors | Free tier has rate limits, wait a moment |

---

## 🚀 Deployment Cheat Sheet

### Backend (Render.com)
```bash
# Set env variables:
GEMINI_API_KEY=your_key
PORT=5000

# Command: npm install && npm start
```

### Frontend (Vercel)
```bash
# Set env variables:
VITE_API_URL=https://your-backend.onrender.com/api

# Import from GitHub, auto-deploys on push
```

---

## 🎓 Key Files to Customize

### AI Prompts
- `backend/ai/geminiService.js` – Edit `TRANSCRIPT_GROUNDING_PROMPT` and functions

### UI Theme
- `frontend/tailwind.config.js` – Colors and styling
- `frontend/src/index.css` – Global styles

### API Routes
- `backend/routes/analyzeRoutes.js` – Add new endpoints

### Frontend Pages
- `frontend/src/pages/HomePage.jsx` – Home page
- `frontend/src/pages/ResultsPage.jsx` – Results display

---

## 📊 Architecture at a Glance

```
YouTube URL
    ↓
Extract Transcript
    ↓
Split into Chunks
    ↓
Generate Embeddings
    ↓
Parallel Generation:
├─ Summary
├─ Notes
├─ Flashcards
├─ Quiz
└─ Mindmap
    ↓
Display to User
    ↓
Chat with RAG (using embeddings)
```

---

## 💡 Tips

- **First run** – Allow 2 minutes for full analysis
- **Chunk size** – Default 500 words, adjust in `chunkTranscriptWithTimestamps()`
- **Rate limits** – Free Gemini tier: 60 calls/minute
- **Embedding cost** – Only generate when needed (for chat)
- **Production** – Add Redis caching, save sessions, rate limiting

---

## ✨ You're All Set!

The application is **production-ready**. Everything is modular, well-organized, and documented.

**Start building. Ask questions. Add features. Deploy when ready.**

---

**Questions? Check [README.md](./README.md) or [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)**

Happy building! 🚀
