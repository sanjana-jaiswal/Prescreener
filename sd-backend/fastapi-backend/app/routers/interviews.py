from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas
from app.services.scoring_service import calculate_score, determine_verdict, parse_transcript, rate_answer_with_groq
from datetime import datetime

router = APIRouter()


@router.post("/interviews/start", response_model=schemas.InterviewStartResponse)
async def start_interview(request: schemas.InterviewStartRequest, db: Session = Depends(get_db)):

    candidate = db.query(models.Candidate).filter(
        models.Candidate.email == request.email
    ).first()

    if not candidate:
        candidate = models.Candidate(
            full_name=request.full_name,
            email=request.email,
            phone=request.phone,
            role=request.role
        )
        db.add(candidate)
        db.commit()
        db.refresh(candidate)

    interview = models.Interview(
        candidate_id=candidate.id,
        status="in_progress",
        started_at=datetime.utcnow()
    )
    db.add(interview)
    db.commit()
    db.refresh(interview)

    return schemas.InterviewStartResponse(interview_id=interview.id)


@router.post("/interviews/webhook", response_model=schemas.WebhookResponse)
async def interview_webhook(payload: dict, db: Session = Depends(get_db)):

    message = payload.get("message", {})
    message_type = message.get("type", "")

    print(f"WEBHOOK TYPE RECEIVED: {message_type}")

    if message_type != "end-of-call-report":
        print(f"Ignoring webhook type: {message_type}")
        return schemas.WebhookResponse(status="ignored")

    call_id = message.get("call", {}).get("id", "")
    artifact = message.get("artifact", {})
    transcript = artifact.get("transcript", "")
    duration_seconds = int(message.get("durationSeconds", 0))
    summary = message.get("summary", "")

    print(f"Processing end-of-call-report for call_id: {call_id}")
    print(f"Transcript length: {len(transcript)} chars")

    interview = db.query(models.Interview).filter(
        models.Interview.status == "in_progress"
    ).order_by(models.Interview.created_at.desc()).first()

    if not interview:
        print("No in_progress interview found")
        return schemas.WebhookResponse(status="interview not found")

    print(f"Found interview ID: {interview.id}")

    interview.vapi_call_id = call_id

    parsed_questions = parse_transcript(transcript)
    print(f"Parsed {len(parsed_questions)} questions from transcript")

    for q in parsed_questions:
        if q["candidate_answer"]:
            q["rating"] = await rate_answer_with_groq(
                q["question_text"],
                q["candidate_answer"]
            )
            print(f"Rated answer: {q['rating']}/3")

    for q in parsed_questions:
        question = models.InterviewQuestion(
            interview_id=interview.id,
            question_text=q["question_text"],
            candidate_answer=q["candidate_answer"],
            rating=q["rating"],
            keywords_matched=q["keywords_matched"]
        )
        db.add(question)

    score = calculate_score(parsed_questions)
    verdict = determine_verdict(score)

    interview.transcript = transcript
    interview.summary = summary
    interview.score = score
    interview.verdict = verdict
    interview.status = "completed"
    interview.duration_seconds = duration_seconds
    interview.ended_at = datetime.utcnow()
    db.commit()

    print(f"Interview {interview.id} completed. Score: {score}, Verdict: {verdict}")

    return schemas.WebhookResponse(status="ok")


@router.get("/interviews/list", response_model=list[schemas.InterviewListResponse])
def list_interviews(db: Session = Depends(get_db)):
    interviews = db.query(models.Interview).order_by(
        models.Interview.created_at.desc()
    ).all()
    return interviews


@router.get("/interviews/{interview_id}", response_model=schemas.InterviewResponse)
def get_interview(interview_id: int, db: Session = Depends(get_db)):
    interview = db.query(models.Interview).filter(
        models.Interview.id == interview_id
    ).first()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found")
    return interview