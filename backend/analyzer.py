import json
import os
from typing import Optional

from groq import Groq

from models import ResumeAnalysis, InterviewQuestion, RewriteSuggestion

client = Groq(api_key=os.getenv("GROQ_API_KEY"))
MODEL = "llama-3.3-70b-versatile"

ANALYSIS_SYSTEM = """You are an expert HR consultant, technical recruiter, and ATS specialist with 15+ years of experience reviewing resumes across all industries.

Evaluate resumes on overall quality, ATS compatibility, skills, experience quality, and career progression.
When a job description is provided, also assess match score and gaps.

Return ONLY valid JSON matching this exact structure:
{
  "overall_score": <integer 0-100>,
  "ats_score": <integer 0-100>,
  "summary": "<2-3 sentence professional summary>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "weaknesses": ["<weakness 1>", "<weakness 2>", "<weakness 3>"],
  "suggestions": ["<suggestion 1>", "<suggestion 2>", "<suggestion 3>", "<suggestion 4>", "<suggestion 5>"],
  "skills": {
    "found": ["<skill 1>", "<skill 2>"],
    "missing": ["<missing skill 1>", "<missing skill 2>"],
    "score": <integer 0-100>
  },
  "experience_level": "<Entry Level|Junior|Mid-Level|Senior|Lead|Principal|Executive>",
  "keywords": ["<keyword 1>", "<keyword 2>"],
  "job_match_score": <integer 0-100 or null>,
  "job_match_feedback": "<feedback string or null>",
  "weak_bullets": ["<exact weak bullet point copied from the resume>", "<another weak bullet>"]
}

For weak_bullets: copy 3-5 actual bullet points or sentences directly from the resume that are vague, passive, missing metrics, or use weak verbs like "responsible for", "helped", "worked on", "assisted". These are the lines most hurting the score. Copy them verbatim from the resume text.

Be specific and constructive. Provide at least 3 items in strengths, weaknesses, suggestions. Include 10-20 keywords."""


def _strip_fences(raw: str) -> str:
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    return raw.strip()


def analyze_resume(resume_text: str, job_description: Optional[str] = None) -> ResumeAnalysis:
    content = f"RESUME:\n{resume_text}"
    if job_description:
        content += f"\n\nJOB DESCRIPTION:\n{job_description}"

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": ANALYSIS_SYSTEM},
            {"role": "user", "content": content},
        ],
        max_tokens=2000,
        temperature=0.3,
    )
    data = json.loads(_strip_fences(response.choices[0].message.content))
    return ResumeAnalysis(**data)


def generate_cover_letter(resume_text: str, job_description: str = "") -> str:
    user_msg = f"Write a cover letter for this candidate.\n\nRESUME:\n{resume_text}"
    if job_description.strip():
        user_msg += f"\n\nJOB DESCRIPTION:\n{job_description}"
    else:
        user_msg += "\n\nNo specific job description provided — write a strong general cover letter highlighting their top skills and experience."

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {
                "role": "system",
                "content": (
                    "You are an expert career coach who writes compelling, personalized cover letters. "
                    "Write professionally in 3-4 focused paragraphs. "
                    "Do not use placeholders like [Your Name] — write the letter ready to use based on the information provided. "
                    "Open with a strong hook, highlight key achievements, and close with a confident call to action."
                ),
            },
            {"role": "user", "content": user_msg},
        ],
        max_tokens=1000,
        temperature=0.7,
    )
    return response.choices[0].message.content.strip()


def predict_interview_questions(resume_text: str, job_description: Optional[str] = None) -> list[InterviewQuestion]:
    context = f"RESUME:\n{resume_text}"
    if job_description:
        context += f"\n\nJOB DESCRIPTION:\n{job_description}"

    prompt = (
        f"Based on this candidate's profile, generate 10 interview questions they are likely to face. "
        f"Include a mix of Behavioral, Technical, Situational, and General questions.\n\n{context}\n\n"
        f"Return ONLY valid JSON as an array:\n"
        f'[{{"question": "...", "category": "Behavioral|Technical|Situational|General", "tip": "brief answer tip"}}, ...]'
    )

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": "You are an expert interview coach. Return only valid JSON arrays."},
            {"role": "user", "content": prompt},
        ],
        max_tokens=2000,
        temperature=0.5,
    )
    data = json.loads(_strip_fences(response.choices[0].message.content))
    return [InterviewQuestion(**q) for q in data]


def rewrite_bullets(bullets: str) -> list[RewriteSuggestion]:
    prompt = (
        f"Rewrite these resume bullet points to be more impactful, quantified where possible, and ATS-friendly. "
        f"Use strong action verbs. Keep each bullet concise.\n\nBULLET POINTS:\n{bullets}\n\n"
        f"Return ONLY valid JSON as an array:\n"
        f'[{{"original": "...", "rewritten": "...", "improvement": "one-line explanation of what changed"}}, ...]'
    )

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": "You are an expert resume writer. Return only valid JSON arrays."},
            {"role": "user", "content": prompt},
        ],
        max_tokens=2000,
        temperature=0.3,
    )
    data = json.loads(_strip_fences(response.choices[0].message.content))
    return [RewriteSuggestion(**s) for s in data]
