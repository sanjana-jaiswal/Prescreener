from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


# --- Request Schemas ---

class InterviewStartRequest(BaseModel):
    full_name: str
    email: EmailStr
    phone: str
    role: str


# --- Response Schemas ---

class CandidateResponse(BaseModel):
    id: int
    full_name: str
    email: str
    phone: str
    role: str
    created_at: datetime

    class Config:
        from_attributes = True


class InterviewQuestionResponse(BaseModel):
    id: int
    question_text: str
    candidate_answer: Optional[str]
    rating: int
    keywords_matched: Optional[list]

    class Config:
        from_attributes = True


class InterviewResponse(BaseModel):
    id: int
    vapi_call_id: Optional[str]
    status: str
    verdict: str
    score: Optional[float]
    transcript: Optional[str]
    summary: Optional[str]
    duration_seconds: Optional[int]
    started_at: Optional[datetime]
    ended_at: Optional[datetime]
    created_at: datetime
    candidate: CandidateResponse
    questions: List[InterviewQuestionResponse] = []

    class Config:
        from_attributes = True


class InterviewListResponse(BaseModel):
    id: int
    status: str
    verdict: str
    score: Optional[float]
    created_at: datetime
    candidate: CandidateResponse

    class Config:
        from_attributes = True


class InterviewStartResponse(BaseModel):
    interview_id: int


class WebhookResponse(BaseModel):
    status: str