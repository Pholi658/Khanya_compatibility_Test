from typing import List, Dict

CATEGORY_QUESTIONS = {
    "Spiritual": [1, 2],
    "Emotional": [3, 4],
    "Communication": [5, 6],
    "Values": [7, 8],
    "Intimacy": [9, 10],
    "Financial": [11, 12],
    "Family & Culture": [13, 14],
    "Lifestyle": [15, 16],
    "Psychological": [17, 18],
    "Commitment": [19, 20],
}

def calculate_alignment(a_answers: Dict[int,int], b_answers: Dict[int,int]):
    alignments = []
    for q in range(1, 21):
        diff = abs(a_answers[q] - b_answers[q])
        alignment = (1 - diff / 3) * 100
        alignments.append(alignment)

    overall = sum(alignments) / len(alignments)
    return round(overall), alignments

def category_scores(alignments: List[int]):
    categories = {}
    for category, qs in CATEGORY_QUESTIONS.items():
        score = round(sum(alignments[q-1] for q in qs)/len(qs))
        categories[category] = score
    return categories

def overall_label(score: int) -> str:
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

def category_label(score: int) -> str:
    if score >= 80:
        return "Strong Alignment"
    elif score >= 60:
        return "Healthy but Growing"
    elif score >= 40:
        return "Needs Conversation"
    else:
        return "Potential Source of Conflict"