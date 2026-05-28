from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional

from parser import extract_text
from analyzer import analyze_resume, generate_cover_letter, predict_interview_questions, rewrite_bullets
from models import ResumeAnalysis, InterviewQuestionsResponse, RewriteResponse, CoverLetterResponse

app = FastAPI(title="ResumeIQ API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ALLOWED_EXTENSIONS = {".pdf", ".docx", ".doc", ".txt"}
MAX_FILE_SIZE = 10 * 1024 * 1024


def _read_resume(file_bytes: bytes, filename: str, max_size: int = MAX_FILE_SIZE) -> str:
    if len(file_bytes) > max_size:
        raise HTTPException(status_code=400, detail="File exceeds 10 MB limit")
    if len(file_bytes) == 0:
        raise HTTPException(status_code=400, detail="Uploaded file is empty")
    ext = "." + filename.rsplit(".", 1)[-1].lower() if "." in filename else ""
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail=f"Unsupported file type. Allowed: PDF, DOCX, TXT")
    try:
        text = extract_text(file_bytes, filename)
    except Exception:
        raise HTTPException(status_code=422, detail="Could not read the file. Make sure it is not corrupted.")
    if len(text.strip()) < 50:
        raise HTTPException(status_code=422, detail="File content is too short to analyze.")
    return text


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/analyze", response_model=ResumeAnalysis)
async def analyze(
    resume: UploadFile = File(...),
    job_description: Optional[str] = Form(None),
):
    text = _read_resume(await resume.read(), resume.filename or "")
    try:
        return analyze_resume(text, job_description or None)
    except Exception:
        raise HTTPException(status_code=500, detail="Analysis failed. Please try again.")


@app.post("/cover-letter", response_model=CoverLetterResponse)
async def cover_letter(
    resume: UploadFile = File(...),
    job_description: Optional[str] = Form(None),
):
    text = _read_resume(await resume.read(), resume.filename or "")
    try:
        letter = generate_cover_letter(text, job_description or "")
        return CoverLetterResponse(cover_letter=letter)
    except Exception:
        raise HTTPException(status_code=500, detail="Cover letter generation failed. Please try again.")


@app.post("/interview-questions", response_model=InterviewQuestionsResponse)
async def interview_questions(
    resume: UploadFile = File(...),
    job_description: Optional[str] = Form(None),
):
    text = _read_resume(await resume.read(), resume.filename or "")
    try:
        questions = predict_interview_questions(text, job_description or None)
        return InterviewQuestionsResponse(questions=questions)
    except Exception:
        raise HTTPException(status_code=500, detail="Could not generate interview questions. Please try again.")


@app.post("/rewrite", response_model=RewriteResponse)
async def rewrite(bullets: str = Form(...)):
    if len(bullets.strip()) < 10:
        raise HTTPException(status_code=400, detail="Please provide at least one bullet point.")
    try:
        suggestions = rewrite_bullets(bullets)
        return RewriteResponse(suggestions=suggestions)
    except Exception:
        raise HTTPException(status_code=500, detail="Rewrite failed. Please try again.")
