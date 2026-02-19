sections = {
    "Spiritual": [1,2],
    "Emotional": [3,4],
    "Communication": [5,6],
    "Values": [7,8],
    "Intimacy": [9,10],
    "Financial": [11,12],
    "Family": [13,14],
    "Lifestyle": [15,16],
    "Healing": [17,18],
    "Commitment": [19,20],
}

def calculate_results(data):
    scores = data["answers"]
    results = {}
    total = 0

    for section, q_nums in sections.items():
        section_score = sum(scores[str(q)] for q in q_nums) / len(q_nums)
        results[section] = round(section_score, 2)
        total += section_score

    overall = round(total / len(sections), 2)

    return {
        "overall": overall,
        "sections": results
    }
