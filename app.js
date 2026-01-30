const questions = [
    {
        question: "ชินจังมีชื่อจริงว่าอะไร?",
        image: "pp/1.jpg",
        options: ["โนฮาร่า ชินโนะซึเกะ", "ซาโต้ ชินจัง", "ทานากะ ชินโนะซึเกะ", "คาซามะ ชินจัง"],
        answer: 0
    },
    {
        question: "สุนัขของชินจังชื่ออะไร?",
        image: "pp/2.jpg",
        options: ["คุโระ", "ชิโระ", "ช็อกโกบี้", "เนเน่"],
        answer: 1
    },
    {
        question: "ชินจังชอบกินขนมอะไรมากที่สุด?",
        image: "pp/3.jpg",
        options: ["ป็อกกี้", "ช็อกโกบี้", "เยลลี่หมี", "มันฝรั่งทอด"],
        answer: 1
    },
    {
        question: "น้องสาวของชินจังชื่ออะไร?",
        image: "pp/R.jpg",
        options: ["ฮิมาวาริ", "มิซาเอะ", "นานาโกะ", "ไอจัง"],
        answer: 0
    },
    {
        question: "หน้ากากที่เป็นฮีโร่ในดวงใจของชินจังคือใคร?",
        image: "pp/4.jpg",
        options: ["หน้ากากทักซิโด้", "หน้ากากมดแดง", "หน้ากากแอคชั่น", "หน้ากากเสือ"],
        answer: 2
    },
    {
        question: "คุณแม่ของชินจังชื่ออะไร?",
        image: "pp/5.jpg",
        options: ["มิซาเอะ", "โยชินางะ", "มัตสึซากะ", "นานาโกะ"],
        answer: 0
    },
    {
        question: "กลุ่มเพื่อนของชินจังชื่อกลุ่มอะไร?",
        image: "pp/6.jpeg",
        options: ["กลุ่มเด็กแสบ", "หน่วยป้องกันคาซึคาเบะ", "กลุ่มแก๊งฟุตาบะ", "กลุ่มชินจังและผองเพื่อน"],
        answer: 1
    },
    {
        question: "ชินจังเรียนชั้นอะไรในโรงเรียนอนุบาล?",
        image: "pp/7.jpg",
        options: ["ชั้นต้น", "ชั้นกลาง", "ชั้นปลาย", "อนุบาลปีที่ 3"],
        answer: 3
    },
    {
        question: "สีเสื้อผ้าที่ชินจังใส่เป็นประจำมักจะเป็นสีอะไร?",
        image: "pp/8.jpg",
        options: ["แดง", "เหลือง", "เขียว", "น้ำเงิน"],
        answer: 1
    },
    {
        question: "เพื่อนสนิทของชินจังคนหนึ่งชื่ออะไรที่มักจะใส่แว่น?",
        image: "pp/9.jpg",
        options: ["โบโบะ", "มาซาโตะ", "เคนจัง", "ชิโนบุ"],
        answer: 1
    }
];


let currentQuestionIndex = 0;
let score = 0;
let canAnswer = true;

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressFill = document.getElementById('progress');
const currentScoreDisplay = document.getElementById('current-score');
const finalScoreDisplay = document.getElementById('final-score');
const rankText = document.getElementById('rank-text');

// Audio setup
const correctSound = new Audio('correct_sound.mp3');
const wrongSound = new Audio('wrong_sound.mp3');

function startGame() {
    currentQuestionIndex = 0;
    score = 0;
    showScreen(quizScreen);
    updateScore();
    loadQuestion();
}

function showScreen(screen) {
    [startScreen, quizScreen, resultScreen].forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

function loadQuestion() {
    canAnswer = true;
    const q = questions[currentQuestionIndex];

    questionText.innerText = q.question;

    // ⭐ แสดงรูปคำถาม
    const questionImage = document.getElementById("question-image");
    if (q.image) {
        questionImage.src = q.image;
        questionImage.style.display = "block";
    } else {
        questionImage.style.display = "none";
    }

    optionsContainer.innerHTML = '';

    // Progress bar
    const progress = (currentQuestionIndex / questions.length) * 100;
    progressFill.style.width = `${progress}%`;

    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index, btn);
        optionsContainer.appendChild(btn);
    });
}


function checkAnswer(selectedIndex, btn) {
    if (!canAnswer) return;
    canAnswer = false;

    const correctIndex = questions[currentQuestionIndex].answer;
    const buttons = optionsContainer.querySelectorAll('.option-btn');

    if (selectedIndex === correctIndex) {
        score++;
        btn.classList.add('correct');
        correctSound.play().catch(() => {});
    } else {
        btn.classList.add('wrong');
        buttons[correctIndex].classList.add('correct');
        wrongSound.play().catch(() => {});
    }

    updateScore();

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1500);
}

function updateScore() {
    currentScoreDisplay.innerText = score;
}

function showResult() {
    progressFill.style.width = '100%';
    finalScoreDisplay.innerText = `${score}/${questions.length}`;
    
    let rank = "";
    if (score === questions.length) rank = "สุดยอดแฟนพันธุ์แท้หน้ากากแอคชั่น! 🌟";
    else if (score >= questions.length / 2) rank = "เก่งมากเจ้าหนูชินจัง! 🍑";
    else rank = "ไปดูชินจังเพิ่มอีกนิดนะจ๊ะ! 📺";
    
    rankText.innerText = rank;
    showScreen(resultScreen);
}

startBtn.onclick = startGame;
restartBtn.onclick = startGame;