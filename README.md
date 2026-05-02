# 📄 RAG File Chat API

A simple RAG-based backend built with Node.js, Express, MongoDB, and OpenAI. Upload files and ask questions from them using AI.

---

## 🚀 Features

- Upload PDF files
- Extract and chunk text
- Generate embeddings (OpenAI)
- Store in MongoDB
- Ask questions using RAG
- Get AI-generated answers

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- OpenAI API
- Multer
- PDF-Parse

---

## 📁 Project Flow

Upload → Extract Text → Chunk → Embed → Store in DB  
Ask Question → Embed Query → Retrieve Chunks → AI Response

---

## ⚙️ Setup

```bash
pnpm install
pnpm dev
```

---

## 🔐 Environment Variables

```bash
PORT=8080
MONGO_URI=your_mongodb_uri
OPENROUTER_API_KEY=your_openrouter_api_key
```

---

## 📡 API

### Upload File

```http
POST /api/v1/upload
```

### Ask Question

```http
POST /api/v1/ask
```

---

## 🧠 Concept

RAG = Retrieval + Generation
We retrieve relevant text from documents and pass it to AI for answering.
