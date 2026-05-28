from pydantic import BaseModel
from typing import List, Optional


class SkillAnalysis(BaseModel):
    found: List[str]
    missing: List[str]
    score: int


class ResumeAnalysis(BaseModel):
    overall_score: int
    ats_score: int
    summary: str
    strengths: List[str]
    weaknesses: List[str]
    suggestions: List[str]
    skills: SkillAnalysis
    experience_level: str
    keywords: List[str]
    job_match_score: Optional[int] = None
    job_match_feedback: Optional[str] = None
    weak_bullets: List[str] = []


class InterviewQuestion(BaseModel):
    question: str
    category: str
    tip: str


class InterviewQuestionsResponse(BaseModel):
    questions: List[InterviewQuestion]


class RewriteSuggestion(BaseModel):
    original: str
    rewritten: str
    improvement: str


class RewriteResponse(BaseModel):
    suggestions: List[RewriteSuggestion]


class CoverLetterResponse(BaseModel):
    cover_letter: str
