from fastapi import FastAPI, Request
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from compatibility import calculate_results

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")


class Answers(BaseModel):
    person1: list[int]
    person2: list[int]


@app.get("/")
async def welcome(request: Request):
    return templates.TemplateResponse("welcome.html", {"request": request})


@app.get("/questions")
async def questions(request: Request):
    return templates.TemplateResponse("questions.html", {"request": request})


@app.get("/results")
async def results_page(request: Request):
    return templates.TemplateResponse("results.html", {"request": request})


@app.post("/calculate")
async def calculate(data: Answers):
    return calculate_results(data.person1, data.person2)