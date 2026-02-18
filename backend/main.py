from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from compatibility import calculate_alignment

app = FastAPI()

# Mount static and templates
app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

# ------------------ Helper: Category Scores ------------------
CATEGORY_QUESTIONS = {
    "Spiritual": [1,2],
    "Emotional": [3,4],
    "Communication": [5,6],
    "Values & Life Vision": [7,8],
    "Intimacy": [9,10],
    "Financial": [11,12],
    "Family & Culture": [13,14],
    "Lifestyle": [15,16],
    "Psychological Healing": [17,18],
    "Commitment & Covenant": [19,20]
}

def overall_label(score):
    if score >= 85:
        return "Covenant-Level Alignment"
    elif score >= 70:
        return "Secure & Harmonized"
    elif score >= 55:
        return "Growth-Centered Partnership"
    elif score >= 40:
        return "Intentional Alignment Needed"
    else:
        return "Foundational Conversations Needed"

def category_label(score):
    if score >= 80:
        return "Strong Alignment"
    elif score >= 60:
        return "Healthy but Growing"
    elif score >= 40:
        return "Needs Conversation"
    else:
        return "Potential Source of Conflict"

def compute_category_scores(alignments):
    categories = {}
    for cat, qs in CATEGORY_QUESTIONS.items():
        # adjust for 0-index in list
        avg = round((alignments[qs[0]-1] + alignments[qs[1]-1]) / 2)
        categories[cat] = {
            "score": avg,
            "label": category_label(avg)
        }
    return categories

# ------------------ Routes ------------------
@app.get("/", response_class=HTMLResponse)
async def welcome(request: Request):
    return templates.TemplateResponse("welcome.html", {"request": request})

@app.get("/questions", response_class=HTMLResponse)
async def questions(request: Request):
    return templates.TemplateResponse("questions.html", {"request": request})

@app.post("/submit_answers/")
async def submit_answers(data: dict):
    a_answers = data.get("answers", {})  # assume this is partner A
    # For MVP, we just compare the answers with themselves (or placeholder B)
    # In real scenario, both partners would submit separately
    # Here we compute self-alignment for demo
    overall_score, alignments = calculate_alignment(a_answers, a_answers)

    categories = compute_category_scores(alignments)
    result = {
        "overall_score": overall_score,
        "overall_label": overall_label(overall_score),
        "categories": categories,
        "per_question": alignments
    }
    return JSONResponse(result)

@app.get("/results", response_class=HTMLResponse)
async def results(request: Request):
    return templates.TemplateResponse("results.html", {"request": request})
