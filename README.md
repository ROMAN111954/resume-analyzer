# ResumeIQ — AI-Powered Resume Analyzer

A full-stack web application that analyzes resumes using AI and provides detailed feedback including ATS scoring, skills evaluation, cover letter generation, interview preparation, and bullet point rewriting.

![ResumeIQ](https://img.shields.io/badge/ResumeIQ-AI%20Resume%20Analyzer-6366f1?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## Features

- **Resume Analysis** — Upload PDF, DOCX, or TXT resume and get an instant detailed report
- **ATS Score** — Check how well your resume performs against Applicant Tracking Systems
- **Skills Analysis** — See which skills you have and which ones you're missing
- **Strengths & Weaknesses** — Detailed feedback on what's working and what needs improvement
- **Cover Letter Generator** — Generate a tailored cover letter based on your resume and job description
- **Interview Prep** — Get 10 predicted interview questions with answer tips based on your resume
- **Bullet Point Rewriter** — Automatically detects weak bullet points in your resume and rewrites them to be stronger and more impactful
- **Job Match Score** — Paste a job description and see how well your resume matches
- **Analysis History** — View and revisit your last 10 analyses
- **PDF Export** — Export your full analysis report as a PDF

---

## Tech Stack

### Backend
| Technology | Purpose |
|-----------|---------|
| **Python** | Core backend language |
| **FastAPI** | REST API framework |
| **Uvicorn** | ASGI web server |
| **Groq API (Llama 3.3 70B)** | AI model for resume analysis |
| **PyMuPDF** | PDF text extraction |
| **python-docx** | Word document text extraction |
| **Pydantic** | Data validation and serialization |
| **python-dotenv** | Environment variable management |

### Frontend
| Technology | Purpose |
|-----------|---------|
| **React 18** | UI library |
| **TypeScript** | Type-safe JavaScript |
| **Vite** | Build tool and dev server |
| **Tailwind CSS** | Utility-first styling |
| **Axios** | HTTP client for API calls |

---

## Project Structure

```
resume-analyzer/
├── backend/
│   ├── main.py          # FastAPI app, all API endpoints
│   ├── analyzer.py      # Groq AI integration and prompt engineering
│   ├── parser.py        # File text extraction (PDF, DOCX, TXT)
│   ├── models.py        # Pydantic data models
│   ├── requirements.txt # Python dependencies
│   └── .env.example     # Environment variable template
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AnalysisResults.tsx      # Main results view with tabs
    │   │   ├── ScoreRing.tsx            # Animated SVG score rings
    │   │   ├── FileUpload.tsx           # Drag-and-drop file upload
    │   │   ├── CoverLetterTab.tsx       # Cover letter generator
    │   │   ├── InterviewQuestionsTab.tsx # Interview prep
    │   │   ├── RewriteTab.tsx           # Bullet point rewriter
    │   │   ├── FeedbackList.tsx         # Strengths/weaknesses/suggestions
    │   │   ├── SkillsPanel.tsx          # Skills found and missing
    │   │   ├── AnalysisHistory.tsx      # Past analyses panel
    │   │   └── Logo.tsx                 # App logo SVG
    │   ├── contexts/
    │   │   └── ThemeContext.tsx         # Dark mode context
    │   ├── types.ts                     # TypeScript interfaces
    │   └── App.tsx                      # Root component
    ├── package.json
    └── tailwind.config.js
```

---

## Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- A free [Groq API key](https://console.groq.com)

### 1. Clone the repository

```bash
git clone https://github.com/ROMAN111954/resume-analyzer.git
cd resume-analyzer
```

### 2. Set up the backend

```bash
cd backend

# Create environment file
cp .env.example .env
```

Open `.env` and add your Groq API key:
```
GROQ_API_KEY=gsk_your_key_here
```

Install dependencies and start the server:
```bash
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Backend runs at: `http://localhost:8000`

### 3. Set up the frontend

Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/analyze` | Analyze a resume file |
| `POST` | `/cover-letter` | Generate a cover letter |
| `POST` | `/interview-questions` | Predict interview questions |
| `POST` | `/rewrite` | Rewrite resume bullet points |
| `GET` | `/health` | Health check |

---

## How It Works

1. **User uploads** a resume (PDF, DOCX, or TXT)
2. **Backend extracts** the text using PyMuPDF or python-docx
3. **Text is sent** to the Groq API with a carefully engineered prompt
4. **Llama 3.3 70B** analyzes the resume and returns structured JSON
5. **Pydantic validates** the response shape
6. **React frontend** displays the results with animated score rings, skill badges, and feedback sections

---

## Key Concepts Used

- **Prompt Engineering** — Structured prompts that force the AI to return consistent JSON
- **REST API Design** — Clean separation between frontend and backend
- **File Parsing** — Multi-format document text extraction
- **React Component Architecture** — Reusable, composable UI components
- **TypeScript Type Safety** — End-to-end type checking between frontend and backend models
- **Local Storage** — Client-side history persistence without a database
- **SVG Animations** — Custom animated circular progress rings

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `GROQ_API_KEY` | Your Groq API key from [console.groq.com](https://console.groq.com) |

> **Note:** Never commit your `.env` file. It is excluded via `.gitignore`.

---

## License

MIT License — feel free to use this project for learning or as a portfolio piece.

---

Built with FastAPI, React, and Groq (Llama 3.3 70B)
