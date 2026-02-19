CATEGORIES = [
    "Spiritual",
    "Emotional",
    "Communication & Conflict",
    "Values & Life Vision",
    "Sexual & Physical Intimacy",
    "Financial",
    "Family & Social",
    "Lifestyle",
    "Psychological & Healing",
    "Commitment & Covenant"
]

def alignment_score(a, b):
    return (1 - abs(a - b) / 3) * 100

def label_score(score):
    if score >= 85:
        return "Exceptional alignment"
    elif score >= 70:
        return "Strong alignment"
    elif score >= 55:
        return "Moderate alignment"
    elif score >= 40:
        return "Growth area"
    else:
        return "Needs intentional work"

def calculate_results(person1, person2):
    category_scores = []
    index = 0

    for _ in range(10):
        s1 = person1[index:index+2]
        s2 = person2[index:index+2]

        scores = [alignment_score(a, b) for a, b in zip(s1, s2)]
        avg = sum(scores) / len(scores)

        category_scores.append(round(avg, 1))
        index += 2

    overall = round(sum(category_scores) / len(category_scores), 1)

    return {
        "overall": overall,
        "overall_label": label_score(overall),
        "categories": [
            {
                "name": CATEGORIES[i],
                "score": category_scores[i],
                "label": label_score(category_scores[i])
            }
            for i in range(10)
        ]
    }