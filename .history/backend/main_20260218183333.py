from fastapi import FastAPI
from pydantic import BaseModel
from typing import Dict
from compatibility import calculate_alignment, category_scores, overall_label, category_label

app = FastAPI()

# Store sessions in-memory for MVP
sessions = {}

class Answers(BaseModel):
    user_id: str
    partner_id: str
    answers: Dict[int, int]

@app.post("/submit_answers/")
def submit_answers(payload: Answers):
    # Save answers in session
    sessions[payload.user_id] = payload.answers
    if payload.partner_id in sessions:
        # Both answers submitted
        a_answers = sessions[payload.user_id]
        b_answers = sessions[payload.partner_id]
        overall, alignments = calculate_alignment(a_answers, b_answers)
        categories = category_scores(alignments)
        return {
            "overall_score": overall,
            "overall_label": overall_label(overall),
            "categories": {cat: {"score": score, "label": category_label(score)} for cat, score in categories.items()},
            "alignments": alignments
        }
    return {"message": "Waiting for partner to submit."}