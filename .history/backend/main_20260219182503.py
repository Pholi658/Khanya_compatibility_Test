from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from compatibility import calculate_results
from utils import generate_session_id

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/create-session")
def create_session():
    session_id = generate_session_id()
    return {"session_id": session_id}

@app.post("/calculate")
def calculate(payload: dict):
    return calculate_results(payload)
