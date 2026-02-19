const questions = [
"Faith shapes my daily decisions.",
"I rely on spiritual grounding during conflict.",
"I know what helps me feel emotionally safe.",
"I respond to hurt in ways that support connection.",
"I stay respectful during conflict.",
"I take responsibility after misunderstandings.",
"I understand commitment in daily life.",
"My life direction and values are clear.",
"Physical intimacy feels safe and meaningful.",
"I communicate intimacy needs clearly.",
"I understand my relationship with money.",
"I approach finances with transparency.",
"I maintain healthy family boundaries.",
"I balance partnership with outside relationships.",
"I make space for rest and joy.",
"Shared lifestyle alignment matters.",
"I take responsibility for healing.",
"I manage triggers rather than projecting.",
"I believe commitment endures difficulty.",
"I stay emotionally present during storms."
];

let index = 0;
let answers1 = [];
let answers2 = [];

function next(){
    if(index < questions.length){
        let a = prompt(questions[index] + " (Person 1: 1-4)");
        let b = prompt(questions[index] + " (Person 2: 1-4)");
        answers1.push(Number(a));
        answers2.push(Number(b));
        index++;
    } else {
        fetch("/calculate",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({person1:answers1, person2:answers2})
        })
        .then(r=>r.json())
        .then(data=>{
            sessionStorage.setItem("results", JSON.stringify(data));
            window.location.href="/results";
        });
    }
}

if(window.location.pathname === "/results"){
    const data = JSON.parse(sessionStorage.getItem("results"));
    if(data){
        document.getElementById("overallScore").innerText = data.overall + "%";
        document.getElementById("overallLabel").innerText = data.overall_label;

        const details = document.getElementById("details");

        data.categories.forEach(c=>{
            const div = document.createElement("p");
            div.innerText = c.name + ": " + c.score + "% (" + c.label + ")";
            details.appendChild(div);
        });
    }
}

function toggleDetails(){
    const d = document.getElementById("details");
    d.style.display = d.style.display === "none" ? "block" : "none";
}

function downloadTXT(){
    const data = sessionStorage.getItem("results");
    const blob = new Blob([data], {type:"text/plain"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "compatibility.txt";
    a.click();
}

function downloadPNG(){
    html2canvas(document.querySelector("#resultsCard")).then(canvas=>{
        const link = document.createElement("a");
        link.download = "compatibility.png";
        link.href = canvas.toDataURL();
        link.click();
    });
}

function shareWhatsApp(){
    const data = JSON.parse(sessionStorage.getItem("results"));
    const text = `Our compatibility score is ${data.overall}% 💚`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`);
}

function shareFacebook(){
    window.open("https://www.facebook.com/sharer/sharer.php?u=" + window.location.href);
}

function shareTwitter(){
    const data = JSON.parse(sessionStorage.getItem("results"));
    const text = `Our compatibility score is ${data.overall}% 💚`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`);
}
