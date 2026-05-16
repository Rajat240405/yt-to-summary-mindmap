# 🎬 YouTube AI Learning Assistant

An AI-powered full-stack web application that transforms YouTube videos into comprehensive educational materials. Extract summaries, notes, flashcards, quizzes, and mind maps powered by Google Gemini API with RAG (Retrieval Augmented Generation) for intelligent chat.

## ✨ Features

- **📹 YouTube Transcript Extraction** – Automatically extract subtitles from any YouTube video
- **📋 AI Summary** – Concise, educational summaries of video content
- **📝 Structured Notes** – Detailed, well-organized study notes
- **🎴 Flashcards** – Interactive flashcards with flip animations for memorization
- **🎯 Quiz Generator** – Multiple-choice quizzes with score tracking
- **🗺️ Mind Maps** – Visual hierarchy of concepts and topics
- **💬 Transcript-Grounded Chat** – Ask questions about the video with RAG
- **🔐 Hallucination Prevention** – AI only answers from transcript content
- **🎨 Modern UI** – Glass-morphism, dark mode, responsive design
- **⚡ Scalable Architecture** – Modular, production-ready code

---

## 🏗️ Architecture

```
┌───────────────────────────────────────────────────────┐
│                   Frontend (React)                     │
│              Vite + Tailwind CSS + React Flow          │
│  (Home, Results Dashboard, Chat Interface)            │
└────────────────────┬────────────────────────────────┘
                     │ HTTP/REST
                     ↓
┌───────────────────────────────────────────────────────┐
│                Backend (Express.js)                    │
├───────────────────────────────────────────────────────┤
│ Routes/Controllers (Video Analysis, Chat)             │
│ Services (Transcript Extraction, AI Generation)        │
│ RAG Pipeline (Embeddings, Semantic Search)            │
│ AI Services (Google Gemini, Embeddings API)           │
└───────────────────────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        ↓            ↓            ↓
┌──────────────┐ ┌──────────┐ ┌──────────────┐
│   YouTube    │ │  Gemini  │ │  Embeddings  │
│  Transcript  │ │   API    │ │     API      │
└──────────────┘ └──────────┘ └──────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v18+)
- npm or yarn
- Google Gemini API Key (get free at [Google AI Studio](https://aistudio.google.com/app/apikey))

### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Add your Gemini API key to .env
# GEMINI_API_KEY=your_api_key_here

# Start the server
npm run dev
# Server runs on http://localhost:5000
```

### 2. Frontend Setup

```bash
# In another terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
# Frontend runs on http://localhost:5173
```

### 3. Access the Application

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📚 Usage

1. **Paste YouTube URL** – Enter any YouTube URL (youtube.com/watch?v=... or youtu.be/...)
2. **Click Analyze** – Wait for the AI to process the video (1-2 minutes)
3. **Explore Materials** – Browse Summary, Notes, Flashcards, Quiz, Mindmap
4. **Chat with AI** – Ask questions using the floating chat (bottom-right)

---

## 📁 Project Structure

```
youtube-learning-assistant/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── URLInput.jsx
│   │   │   ├── FloatingChat.jsx
│   │   │   └── ResultsTabs.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   └── ResultsPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── hooks/
│   │   │   └── useAsync.js
│   │   ├── utils/
│   │   │   └── youtubeUtils.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
│
├── backend/
│   ├── routes/
│   │   └── analyzeRoutes.js
│   ├── controllers/
│   │   └── analyzeController.js
│   ├── services/
│   │   └── transcriptService.js
│   ├── ai/
│   │   └── geminiService.js
│   ├── embeddings/
│   │   └── embedChunks.js
│   ├── rag/
│   │   └── searchRelevantChunks.js
│   ├── utils/
│   │   ├── extractVideoId.js
│   │   └── chunkText.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── README.md
```

---

## 🔌 API Endpoints

### POST `/api/analyze`
Analyze a YouTube video and generate all learning materials.

**Request:**
```json
{
  "videoUrl": "https://youtube.com/watch?v=..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "videoId": "...",
    "transcript": [...],
    "chunks": [...],
    "embeddedChunks": [...],
    "summary": "...",
    "notes": "...",
    "flashcards": [...],
    "quiz": [...],
    "mindmap": {...}
  }
}
```

### POST `/api/analyze/chat`
Ask a question grounded in the transcript.

**Request:**
```json
{
  "question": "What is the main topic of the video?",
  "embeddedChunks": [...]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "answer": "...",
    "context": [...]
  }
}
```

---

## 🤖 How RAG Works

1. **Transcript Extraction** – Extract full transcript from YouTube
2. **Chunking** – Split transcript into overlapping 500-word chunks
3. **Embeddings** – Generate vector embeddings for all chunks
4. **Question Embedding** – Convert user question to embedding
5. **Semantic Search** – Find top-5 most relevant chunks using cosine similarity
6. **Context Injection** – Send relevant chunks + question to Gemini
7. **Grounded Response** – AI generates answer based ONLY on transcript

**Result:** Hallucination-free, transcript-grounded answers.

---

## 🎯 Key Prompting Strategies

All AI functions enforce these rules:

```
- ONLY use information from provided transcript
- NEVER add outside knowledge
- If unavailable, clearly state so
- Be concise and student-friendly
- Generate structured educational output
```

---

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Vite (fast bundler)
- Tailwind CSS (styling)
- React Router (navigation)
- Axios (HTTP client)
- React Markdown (rendering)
- React Flow (mind map visualization)

**Backend:**
- Node.js + Express.js
- CORS (cross-origin requests)
- dotenv (environment variables)
- youtube-transcript (transcript extraction)
- @google/generative-ai (Gemini API)

**AI & Vector Search:**
- Google Gemini API (text generation)
- Google Embeddings API (vector embeddings)
- In-memory vector store (can upgrade to ChromaDB)
- Cosine similarity (semantic search)

---

## 🚀 Deployment

### Deploy Backend (Vercel, Railway, Render)

```bash
cd backend
npm install
npm start
```

**Environment Variables:**
```
GEMINI_API_KEY=your_key
PORT=5000
NODE_ENV=production
```

### Deploy Frontend (Vercel, Netlify)

```bash
cd frontend
npm run build
# Deploy the dist/ folder
```

**Environment Variables:**
```
VITE_API_URL=https://your-backend.com/api
```

---

## 📊 Performance

- **Transcript extraction:** ~2-5 seconds
- **Embeddings generation:** ~30-60 seconds (5 chunks)
- **AI content generation:** ~30-90 seconds
- **Total analysis time:** ~2 minutes

### Optimizations
- Request caching (save processed videos)
- Lazy chunk processing (generate on-demand)
- Streaming responses (for chat)
- Vector indexing (faster searches)

---

## 🛡️ Security

✅ **API keys in backend only** – Never expose in frontend
✅ **Environment variables** – Use .env files
✅ **CORS enabled** – Restrict origin in production
✅ **Input validation** – Sanitize URLs and questions
✅ **Rate limiting** – Implement on production servers
✅ **Error handling** – Graceful error messages

---

## 🔄 Future Improvements

- [ ] **Authentication** – User accounts & saved sessions
- [ ] **Vector Database** – ChromaDB / Pinecone integration
- [ ] **Multi-language** – Support for non-English videos
- [ ] **PDF Export** – Download notes as PDF
- [ ] **Voice Chat** – Speak questions via Whisper API
- [ ] **Real-time Streaming** – Stream AI responses
- [ ] **Dark/Light Theme Toggle**
- [ ] **Customizable AI Prompts**
- [ ] **Playlist Processing** – Analyze multiple videos
- [ ] **Progress Tracking** – Quiz history, learning stats

---

## 🐛 Troubleshooting

### Issue: "No transcript found"
- Video might have disabled captions
- Try a different YouTube video
- Ensure internet connection is stable

### Issue: Gemini API errors
- Check API key in .env
- Ensure quota not exceeded (free tier: 60 calls/minute)
- Try again in a few moments

### Issue: Embeddings failing
- Google Embeddings API has rate limits
- Add delays between chunk processing
- Consider upgrading to paid tier

### Issue: Frontend can't reach backend
- Ensure backend runs on port 5000
- Check CORS configuration
- Verify .env VITE_API_URL

---

## 📝 License

MIT License – Feel free to use this for learning and projects!

---

## 🤝 Contributing

Contributions are welcome! Feel free to submit PRs for:
- Bug fixes
- Performance improvements
- New features
- Documentation improvements

---

## 📧 Support

For issues or questions, open a GitHub issue or contact the maintainer.

---

## 🙏 Acknowledgments

- Google Gemini API for powerful AI
- YouTube Transcript library for extraction
- React & Vite communities for excellent tools
- Students everywhere for inspiring educational tech

---

**Built with ❤️ for learners everywhere**
