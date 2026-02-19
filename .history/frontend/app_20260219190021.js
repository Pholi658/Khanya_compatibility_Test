// ===== SECTION + STATEMENT DATA =====

const data = [
{
title: "Spiritual Compatibility",
context: "How belief and meaning influence daily life.",
questions: [
"My faith or spirituality actively shapes my daily decisions, values, and priorities.",
"I rely on spiritual grounding (faith, prayer, wisdom, reflection) when navigating conflict and major life choices."
]
},
{
title: "Emotional Compatibility",
context: "How emotional safety and connection are maintained.",
questions: [
"I know what helps me feel emotionally safe and can communicate that clearly.",
"When I feel hurt, anxious, or unseen, I respond in ways that support connection rather than damage it."
]
},
{
title: "Communication & Conflict Compatibility",
context: "How conflict is handled and repaired.",
questions: [
"I am able to stay engaged and respectful during conflict, even when emotions are high.",
"After misunderstandings, I take responsibility and participate in repair."
]
},
{
title: "Values & Life Vision Compatibility",
context: "Shared direction and grounded values.",
questions: [
"I have a clear understanding of what commitment and partnership mean to me in daily life.",
"My long-term life direction and non-negotiable values are clear and grounded."
]
},
{
title: "Sexual & Physical Intimacy Compatibility",
context: "Emotional safety and communication in intimacy.",
questions: [
"Physical and sexual intimacy feel emotionally safe and meaningful to me.",
"I can communicate desires, boundaries, and differences in intimacy with honesty and care."
]
},
{
title: "Financial Compatibility",
context: "Money, security, and shared responsibility.",
questions: [
"I understand my relationship with money and how it affects my sense of safety and control.",
"I am willing to approach finances with transparency, planning, and shared responsibility."
]
},
{
title: "Family, Social & Cultural Compatibility",
context: "Healthy boundaries and relational balance.",
questions: [
"I have clarity around healthy boundaries with family, culture, and community.",
"I prioritize the partnership while maintaining balanced relationships outside it."
]
},
{
title: "Recreational & Lifestyle Compatibility",
context: "Rest, joy, and lifestyle rhythm.",
questions: [
"I know how I rest, recharge, and experience joy — and I make space for it.",
"Shared enjoyment, rhythm, and lifestyle alignment matter to me in partnership."
]
},
{
title: "Psychological & Healing Compatibility",
context: "Emotional awareness and personal healing.",
questions: [
"I am aware of my emotional wounds and take responsibility for my healing.",
"When old triggers arise, I work with them rather than project them onto my partner."
]
},
{
title: "Commitment & Covenant Compatibility",
context: "Resilience and emotional presence.",
questions: [
"My understanding of lifelong commitment includes perseverance during difficulty, boredom, or disappointment.",
"During relational storms, I stay emotionally present rather than withdrawing, numbing, or escaping."
]
}
];

// ===== STATE =====

let sectionIndex = 0;
let questionIndex = 0;
let answers = {};
let questionNumber = 1;

// ===== LOAD CURRENT FLASHCARD =====

function loadCard() {
    const section = data[sectionIndex];
    const question = section.questions[questionIndex];

    document.getElementById("section").innerText = section.title;
    document.getElementById("context").innerText = section.context;
    document.getElementById("statement").innerText = question;

    const totalQuestions = 20;
    const progress = ((questionNumber - 1) / totalQuestions) * 100;
    document.getElementById("bar").style.width = progress + "%";
    
    document.getElementById("backBtn").style.display =
        questionNumber > 1 ? "block" : "none";
}

// ===== HANDLE ANSWER =====

function answer(value) {
    answers[questionNumber] = value;

    questionNumber++;
    questionIndex++;

    if (questionIndex >= data[sectionIndex].questions.length) {
        questionIndex = 0;
        sectionIndex++;
    }

    if (sectionIndex >= data.length) {
        localStorage.setItem("answers", JSON.stringify(answers));
        window.location = "results.html";
        return;
    }

    loadCard();
}
function goBack() {
    if (questionNumber <= 1) return;

    questionNumber--;
    questionIndex--;

    if (questionIndex < 0) {
        sectionIndex--;
        questionIndex = data[sectionIndex].questions.length - 1;
    }

    loadCard();
}
// start
loadCard();
