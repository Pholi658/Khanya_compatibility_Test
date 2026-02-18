// ------------------ Questions array ------------------
const questions = [
    "My faith or spirituality actively shapes my daily decisions, values, and priorities.",
    "I rely on spiritual grounding (faith, prayer, wisdom, reflection) when navigating conflict and major life choices.",
    "I know what helps me feel emotionally safe and can communicate that clearly.",
    "When I feel hurt, anxious, or unseen, I respond in ways that support connection rather than damage it.",
    "I am able to stay engaged and respectful during conflict, even when emotions are high.",
    "After misunderstandings, I take responsibility and participate in repair.",
    "I have a clear understanding of what commitment and partnership mean to me in daily life.",
    "My long-term life direction and non-negotiable values are clear and grounded.",
    "Physical and sexual intimacy feel emotionally safe and meaningful to me.",
    "I can communicate desires, boundaries, and differences in intimacy with honesty and care.",
    "I understand my relationship with money and how it affects my sense of safety and control.",
    "I am willing to approach finances with transparency, planning, and shared responsibility.",
    "I have clarity around healthy boundaries with family, culture, and community.",
    "I prioritize the partnership while maintaining balanced relationships outside it.",
    "I know how I rest, recharge, and experience joy — and I make space for it.",
    "Shared enjoyment, rhythm, and lifestyle alignment matter to me in partnership.",
    "I am aware of my emotional wounds and take responsibility for my healing.",
    "When old triggers arise, I work with them rather than project them onto my partner.",
    "My understanding of lifelong commitment includes perseverance during difficulty, boredom, or disappointment.",
    "During relational storms, I stay emotionally present rather than withdrawing, numbing, or escaping."
];

let current = 0;
let userAnswers = {};

// ------------------ Flashcard Logic ------------------
function showQuestion(){
    if(current < questions.length){
        document.getElementById("question-text").innerText = questions[current];
    }
}

function answer(val){
    userAnswers[current + 1] = val;
    const card = document.getElementById("question-card");
    if(card){
        card.classList.add("slide-off");

        setTimeout(()=>{
            card.classList.remove("slide-off");
            current++;
            if(current < questions.length){
                showQuestion();
            } else {
                submitAnswers();
            }
        }, 500);
    }
}

// ------------------ Submit to Backend ------------------
function submitAnswers(){
    const user_id = sessionStorage.getItem('user_id') || 'user1';
    const partner_id = sessionStorage.getItem('partner_id') || 'user2';

    fetch('/submit_answers/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({user_id, partner_id, answers: userAnswers})
    })
    .then(res => res.json())
    .then(data => {
        sessionStorage.setItem('results', JSON.stringify(data));
        window.location.href = "/results";
    });
}

// ------------------ Load Results ------------------
function loadResults(){
    const data = JSON.parse(sessionStorage.getItem('results'));
    if(!data) return;

    document.getElementById('overall-score').innerText = data.overall_score + "%";
    document.getElementById('overall-label').innerText = data.overall_label;

    const details = document.getElementById('details');
    details.innerHTML = '';
    for(let cat in data.categories){
        let div = document.createElement('div');
        div.classList.add('category-card');
        div.innerHTML = `<h4>${cat}</h4>
                        <p>Score: ${data.categories[cat].score}%</p>
                        <p>Label: ${data.categories[cat].label}</p>`;
        details.appendChild(div);
    }
}

// ------------------ Toggle Detailed Section ------------------
function toggleDetails(){
    const d = document.getElementById('details');
    d.style.display = d.style.display === 'none' ? 'block' : 'none';
}

// ------------------ Download TXT ------------------
function downloadTXT(){
    const data = JSON.parse(sessionStorage.getItem('results'));
    if(!data) return;

    let txt = `Compatibility Results\n\nOverall Score: ${data.overall_score}% - ${data.overall_label}\n\nCategories:\n`;
    for(let cat in data.categories){
        txt += `${cat}: ${data.categories[cat].score}% - ${data.categories[cat].label}\n`;
    }

    const blob = new Blob([txt], {type: 'text/plain'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'compatibility_results.txt';
    a.click();
    URL.revokeObjectURL(url);
}

// ------------------ Download PNG ------------------
function downloadPNG(){
    const container = document.getElementById('results-container');
    html2canvas(container).then(canvas => {
        const link = document.createElement('a');
        link.download = 'compatibility_results.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
}

// ------------------ Share Results on Multiple Platforms ------------------
function shareResults(){
    const container = document.getElementById('results-container');
    html2canvas(container).then(canvas => {
        // PNG data
        const imgData = canvas.toDataURL('image/png');

        // Auto-download PNG so user can attach manually to stories
        const link = document.createElement('a');
        link.download = 'compatibility_results.png';
        link.href = imgData;
        link.click();

        // Prepare share text
        const text = "Check out our Compatibility Results! Try it with your partner.";
        const url = encodeURIComponent(window.location.href);

        // Open WhatsApp Web / Mobile share
        const whatsappURL = `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`;
        
        // Open Twitter share
        const twitterURL = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`;

        // Open Facebook share
        const facebookURL = `https://www.facebook.com/sharer/sharer.php?u=${url}`;

        // Open links in new tabs/windows
        window.open(whatsappURL, '_blank');
        window.open(twitterURL, '_blank');
        window.open(facebookURL, '_blank');

        alert("Your PNG has been downloaded! You can attach it manually to Instagram/Facebook/WhatsApp stories.");
    });
}

// ------------------ Auto-run ------------------
if(document.getElementById('overall-score')){
    loadResults();
}

if(document.getElementById('question-text')){
    showQuestion();
}
