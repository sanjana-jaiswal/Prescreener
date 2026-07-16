from groq import Groq
import os
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


async def rate_answer_with_groq(question: str, answer: str) -> int:
    if not answer or len(answer.strip()) < 5:
        return 0

    prompt = f"""You are a strict technical interview evaluator at a top MNC company.

Rate the following candidate answer on a scale of 0 to 3 based on technical accuracy, depth, and clarity.

Question: {question}

Candidate Answer: {answer}

Rating criteria:
- 3 = Excellent answer — technically accurate, detailed, with real examples or deep understanding
- 2 = Good answer — correct concepts but surface level, missing depth or examples
- 1 = Partial answer — some correct points but incomplete, vague, or missing key concepts
- 0 = Poor answer — wrong, irrelevant, too short, or no real technical content

Respond with ONLY a single digit: 0, 1, 2, or 3. No explanation, no extra text."""

    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=5,
            temperature=0
        )
        rating_text = response.choices[0].message.content.strip()
        rating = int(rating_text[0])
        return max(0, min(3, rating))
    except Exception as e:
        print(f"Groq rating error: {e}")
        return 1


def calculate_score(questions: list) -> float:
    if not questions:
        return 0.0
    total = sum(q.get("rating", 0) for q in questions)
    max_score = len(questions) * 3
    return round((total / max_score) * 100, 2)


def determine_verdict(score: float) -> str:
    if score >= 80:
        return "strong_yes"
    elif score >= 60:
        return "yes"
    elif score >= 40:
        return "no"
    else:
        return "strong_no"


def is_acknowledgement(text: str) -> bool:
    text_lower = text.lower().strip()
    acknowledgements = [
        "got it", "interesting", "thank you", "please go ahead",
        "please explain", "of course", "take your time", "great.",
        "good point", "noted", "understood", "i see", "alright",
        "let us move on", "let's move on", "sure.", "okay.",
        "please continue", "go ahead", "yes, please"
    ]
    for ack in acknowledgements:
        if text_lower.startswith(ack) and len(text_lower) < 60:
            return True
    return False


def is_real_question(text: str) -> bool:
    if is_acknowledgement(text):
        return False
    return "?" in text or len(text) > 60


def parse_transcript(transcript: str) -> list:
    questions = []
    if not transcript:
        return questions

    lines = transcript.strip().split("\n")
    lines = [l.strip() for l in lines if l.strip()]

    current_question = None
    current_answer_parts = []

    for line in lines:
        if line.startswith("AI:"):
            ai_text = line[3:].strip()

            if current_question and current_answer_parts:
                questions.append({
                    "question_text": current_question,
                    "candidate_answer": " ".join(current_answer_parts),
                    "rating": 1,
                    "keywords_matched": []
                })
                current_question = None
                current_answer_parts = []

            if is_real_question(ai_text):
                current_question = ai_text

        elif line.startswith("User:"):
            user_text = line[5:].strip()
            if current_question and len(user_text) > 3:
                current_answer_parts.append(user_text)

    if current_question and current_answer_parts:
        questions.append({
            "question_text": current_question,
            "candidate_answer": " ".join(current_answer_parts),
            "rating": 1,
            "keywords_matched": []
        })

    return questions