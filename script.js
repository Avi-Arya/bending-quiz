// The Scroll of Elements — ATLA Personality Quiz
// Five paths: Air, Water, Earth, Fire, Nonbender

const results = {
    air: {
        title: "The Airbender",
        tagline: "A free spirit, light as the breeze",
        desc: "You move through life like the wind itself — unburdened, adaptable, and full of laughter. You avoid conflict when you can, find joy in the small things, and see the world with curiosity. When others hold on, you let go.",
        strengths: "Creativity, agility, optimism, spiritual connection",
        benders: "Aang, Tenzin, Jinora, Monk Gyatso",
        quote: "\"When we reach our lowest point, we are open to the greatest change.\" — Aang",
        theme: "air"
    },
    water: {
        title: "The Waterbender",
        tagline: "The heart that heals and holds",
        desc: "You lead with empathy. You feel deeply, love fiercely, and protect those close to you. Like water itself, you adapt to any situation — flowing around obstacles rather than breaking against them. You bring people together.",
        strengths: "Empathy, loyalty, emotional intelligence, resilience",
        benders: "Katara, Korra, Yue, Master Pakku",
        quote: "\"Hope is something you give yourself. That is the meaning of inner strength.\" — Iroh",
        theme: "water"
    },
    earth: {
        title: "The Earthbender",
        tagline: "Unshakeable, unmovable, unyielding",
        desc: "You are the rock others lean on. Stubborn in the best way, you know who you are and what you stand for. You wait for the right moment and then act with absolute certainty. You don't change for the world — the world changes around you.",
        strengths: "Strength, loyalty, confidence, determination",
        benders: "Toph, King Bumi, Kyoshi, Bolin",
        quote: "\"Life happens wherever you are, whether you make it or not.\" — Iroh",
        theme: "earth"
    },
    fire: {
        title: "The Firebender",
        tagline: "Passion, drive, and inner fire",
        desc: "You burn with purpose. Whether you're pursuing a goal, defending a friend, or chasing a dream, you bring everything you have. Your energy is magnetic — people follow where you lead. The challenge is learning that real power comes from within.",
        strengths: "Passion, ambition, leadership, courage",
        benders: "Zuko, Iroh, Azula, Wan",
        quote: "\"Fire is the element of power. The people of the Fire Nation have desire and will.\" — Iroh",
        theme: "fire"
    },
    nonbender: {
        title: "The Nonbender",
        tagline: "No bending? No problem.",
        desc: "You prove that greatness doesn't require bending. Sharp-witted, resourceful, and endlessly clever, you outthink your opponents and rise through sheer skill and determination. You're the strategist, the inventor, the warrior who makes it all work.",
        strengths: "Intelligence, resourcefulness, skill, wit",
        benders: "Sokka, Suki, Asami, Mai, Ty Lee, Piandao",
        quote: "\"I'm just a guy with a boomerang. I didn't ask for all this flying and magic.\" — Sokka",
        theme: "nonbender"
    }
};

const questions = [
    {
        text: "A stranger challenges you to a duel. What's your first move?",
        options: [
            { text: "Charge forward — I fight to win.", element: "fire" },
            { text: "Stand my ground and wait for them to attack.", element: "earth" },
            { text: "Dodge and tire them out.", element: "air" },
            { text: "Try to talk them down first.", element: "water" },
            { text: "Study their stance for weaknesses.", element: "nonbender" }
        ]
    },
    {
        text: "Pick a weapon or tool for your journey:",
        options: [
            { text: "A glider staff", element: "air" },
            { text: "Dual broadswords", element: "fire" },
            { text: "A water skin", element: "water" },
            { text: "My own two hands", element: "earth" },
            { text: "A boomerang (and a plan)", element: "nonbender" }
        ]
    },
    {
        text: "Your friends are planning something reckless. You:",
        options: [
            { text: "Am already ten steps ahead — let's go.", element: "fire" },
            { text: "Try to stop them. Someone has to be responsible.", element: "earth" },
            { text: "Make a detailed plan so it actually works.", element: "nonbender" },
            { text: "Go along, but make sure everyone stays safe.", element: "water" },
            { text: "Turn it into an adventure.", element: "air" }
        ]
    },
    {
        text: "What's your idea of the perfect day off?",
        options: [
            { text: "Meditating on a mountaintop", element: "air" },
            { text: "A quiet walk by the ocean", element: "water" },
            { text: "Camping in the wilderness", element: "earth" },
            { text: "A loud, lively festival", element: "fire" },
            { text: "Exploring a bustling city market", element: "nonbender" }
        ]
    },
    {
        text: "Which Team Avatar role suits you best?",
        options: [
            { text: "The free spirit who keeps morale high", element: "air" },
            { text: "The heart that holds everyone together", element: "water" },
            { text: "The unshakeable protector", element: "earth" },
            { text: "The fierce fighter at the front", element: "fire" },
            { text: "The strategist with the plan", element: "nonbender" }
        ]
    },
    {
        text: "You're stressed out. How do you cope?",
        options: [
            { text: "Take a deep breath and let it go.", element: "air" },
            { text: "Talk it out with someone I trust.", element: "water" },
            { text: "Push through — I can handle it.", element: "earth" },
            { text: "Channel it into action.", element: "fire" },
            { text: "Crack a sarcastic joke and keep moving.", element: "nonbender" }
        ]
    },
    {
        text: "Pick a quote that resonates with you:",
        options: [
            { text: "\"When we hit our lowest point, we are open to the greatest change.\"", element: "air" },
            { text: "\"Hope is something you give yourself.\"", element: "water" },
            { text: "\"Life happens wherever you are.\"", element: "earth" },
            { text: "\"Pride is not the opposite of shame, but its source.\"", element: "fire" },
            { text: "\"Leave it to me — I've got a plan.\"", element: "nonbender" }
        ]
    },
    {
        text: "A friend is hurting. You instinctively:",
        options: [
            { text: "Sit quietly with them — presence is enough.", element: "air" },
            { text: "Listen, comfort, and help them heal.", element: "water" },
            { text: "Stand by them no matter what.", element: "earth" },
            { text: "Go after whoever caused it.", element: "fire" },
            { text: "Make them laugh to lift the mood.", element: "nonbender" }
        ]
    }
];

let scores = { air: 0, water: 0, earth: 0, fire: 0, nonbender: 0 };
let currentQ = 0;

function startQuiz() {
    document.getElementById('intro').classList.remove('active');
    document.getElementById('quiz-container').classList.add('active');
    renderQuestion();
}

function renderQuestion() {
    if (currentQ >= questions.length) {
        finishQuiz();
        return;
    }

    const qArea = document.getElementById('question-area');
    const q = questions[currentQ];

    const progressPercent = ((currentQ) / questions.length) * 100;
    document.getElementById('progress-bar-fill').style.width = `${progressPercent}%`;
    document.getElementById('progress-text').innerText = `Question ${currentQ + 1} of ${questions.length}`;

    qArea.classList.remove('fade-in');
    void qArea.offsetWidth;
    qArea.classList.add('fade-in');

    qArea.innerHTML = `<h2 class="question-text">${q.text}</h2>`;

    const grid = document.createElement('div');
    grid.className = 'options-grid';

    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.style.animationDelay = `${i * 0.08}s`;
        btn.innerHTML = `<span class="option-text">${opt.text}</span>`;
        btn.onclick = () => {
            scores[opt.element]++;
            currentQ++;
            renderQuestion();
        };
        grid.appendChild(btn);
    });
    qArea.appendChild(grid);
}

function finishQuiz() {
    document.getElementById('progress-bar-fill').style.width = '100%';
    document.getElementById('quiz-container').classList.remove('active');

    let topElement = 'air';
    let topScore = -1;
    for (const [el, score] of Object.entries(scores)) {
        if (score > topScore) {
            topScore = score;
            topElement = el;
        }
    }

    const res = results[topElement];
    const scroll = document.getElementById('main-scroll');
    scroll.setAttribute('data-theme', res.theme);

    document.getElementById('res-icon').innerHTML = getElementIcon(res.theme, 'large');
    document.getElementById('res-title').innerText = res.title;
    document.getElementById('res-tagline').innerText = res.tagline;
    document.getElementById('res-desc').innerText = res.desc;
    document.getElementById('res-strengths').innerText = res.strengths;
    document.getElementById('res-benders').innerText = res.benders;
    document.getElementById('res-quote').innerText = res.quote;

    document.getElementById('result-box').classList.add('active');
    document.getElementById('result-box').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function getElementIcon(element, size = 'normal') {
    const icons = {
        air: `<svg viewBox="0 0 100 100" class="element-svg air-svg"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3"/><path d="M25 40 Q 50 25, 75 40 Q 50 55, 25 40" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M25 55 Q 50 40, 75 55 Q 50 70, 25 55" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M30 70 Q 50 60, 70 70" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
        water: `<svg viewBox="0 0 100 100" class="element-svg water-svg"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3"/><path d="M50 20 Q 30 45, 30 62 Q 30 80, 50 80 Q 70 80, 70 62 Q 70 45, 50 20 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M45 55 Q 42 62, 48 68" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
        earth: `<svg viewBox="0 0 100 100" class="element-svg earth-svg"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3"/><rect x="30" y="30" width="40" height="40" fill="none" stroke="currentColor" stroke-width="3"/><line x1="30" y1="50" x2="70" y2="50" stroke="currentColor" stroke-width="2"/><line x1="50" y1="30" x2="50" y2="70" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="50" r="5" fill="currentColor"/></svg>`,
        fire: `<svg viewBox="0 0 100 100" class="element-svg fire-svg"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3"/><path d="M50 18 Q 30 40, 35 60 Q 40 80, 50 82 Q 60 80, 65 60 Q 70 40, 50 18 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M50 45 Q 42 55, 45 68 Q 50 75, 55 68 Q 58 55, 50 45 Z" fill="currentColor" opacity="0.4"/></svg>`,
        nonbender: `<svg viewBox="0 0 100 100" class="element-svg nonbender-svg"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3"/><path d="M30 50 Q 50 25, 70 50 Q 50 55, 30 50 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M70 50 Q 75 52, 78 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M28 48 Q 32 50, 30 54" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`
    };
    return icons[element] || '';
}

function resetQuiz() {
    location.reload();
}
