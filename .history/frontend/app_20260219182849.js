const sections = [
"Spiritual Compatibility",
"Emotional Compatibility",
"Communication & Conflict",
"Values & Life Vision",
"Sexual & Physical Intimacy",
"Financial Compatibility",
"Family & Cultural",
"Lifestyle & Recreation",
"Psychological & Healing",
"Commitment & Covenant"
];

let index = 0;
let answers = {};

function load(){
    document.getElementById("section").innerText = sections[index];
    document.getElementById("statement").innerText =
        "Reflect and respond honestly.";
    document.getElementById("bar").style.width =
        ((index)/sections.length)*100 + "%";
}

function answer(value){
    answers[index+1] = value;
    index++;

    if(index >= sections.length){
        localStorage.setItem("answers", JSON.stringify(answers));
        window.location = "results.html";
        return;
    }

    load();
}

load();
