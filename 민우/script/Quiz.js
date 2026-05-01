const quizData = [
    {
        question: "이 유명한 애니메이션에서 '인생은 초콜릿 상자와 같다. 무엇을 고를지 모른다.'라는 대사는 어떤 영화에서 나왔을까요?",
        options: ["리틀 포레스트", "포레스트 검프", "주토피아", "토이 스토리"],
        answer: "포레스트 검프"
    },
    {
        question: "이 마블 영화에서 '나는 아이언맨이다.'라는 대사는 누구의 대사인가요?",
        options: ["토니 스타크", "스티브 로저스", "토르", "헐크"],
        answer: "토니 스타크"
    },
    {
        question: "이 애니메이션에서 '세상은 너에게 달려있어'라는 대사는 어떤 영화에서 나왔을까요?",
        options: ["코코", "인사이드 아웃", "겨울왕국", "모아나"],
        answer: "모아나"
    },
    {
        question: "이 마블 영화에서 '우리는 함께 싸운다.'라는 대사는 어떤 영화에서 나왔을까요?",
        options: ["어벤져스", "가디언즈 오브 갤럭시", "블랙 팬서", "스파이더맨: 홈커밍"],
        answer: "어벤져스"
    },
    {
        question: "이제 네가 나를 믿어줄 때가 왔어.",
        options: ["다크 나이트", "인셉션", "스파이더맨", "인터스텔라"],
        answer: "다크 나이트"
    },
    {
        question: "이 일본 애니메이션에서 '그리워하다, 너를'이라는 대사는 어떤 영화에서 나왔을까요?",
        options: ["센과 치히로의 행방불명", "너의 이름은", "바람계곡의 나우시카", "토토로"],
        answer: "너의 이름은"
    },
    {
        question: "이 영화에서 '이건 나의 마지막 기회다.'라는 대사는 어떤 영화에서 나왔을까요?",
        options: ["킹스맨: 퍼스트 에이전트", "스파이더맨: 노 웨이 홈", "프리 가이", "탑건: 매버릭"],
        answer: "스파이더맨: 노 웨이 홈"
    },
    {
        question: "이 마블 영화에서 '아무도 나를 멈출 수 없다.'라는 대사는 어떤 영화에서 나왔을까요?",
        options: ["블랙 팬서", "닥터 스트레인지", "샹치와 텐 링즈의 전설", "어벤져스: 엔드게임"],
        answer: "샹치와 텐 링즈의 전설"
    },
    {
        question: "'이제는 내가 히어로가 되어야 해.'라는 대사는 어떤 영화에서 나왔을까요?",
        options: ["나의 히어로 아카데미아: 유어 넥스트", "나의 히어로 아카데미아: 월드 히어로즈 미션", "나의 히어로 아카데미아: 히어로즈: 라이징", "나의 히어로 아카데미아: 더 무비 3"],
        answer: "나의 히어로 아카데미아: 유어 넥스트"
    },
    {
        question: "이 영화에서 '나는 베놈이다.'라는 대사는 어떤 영화에서 나왔을까요?",
        options: ["베놈: 렛 데어 비 카니지", "스파이더맨: 노 웨이 홈", "어벤져스: 엔드게임", "닥터 스트레인지"],
        answer: "베놈: 렛 데어 비 카니지"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let incorrectAttempts = 0; // 틀린 횟수
const maxAttempts = 3; // 최대 시도 횟수
let timer; // 타이머 변수
const timeLimit = 5; // 각 질문의 제한 시간 (초)

const quizContainer = document.getElementById("quiz");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");

// 퀴즈가 시작될 때 질문 로드
function loadQuestion() {
    if (currentQuestionIndex < quizData.length && incorrectAttempts < maxAttempts) {
        const currentQuestion = quizData[currentQuestionIndex];
        quizContainer.innerHTML = `
            <h2>${currentQuestion.question}</h2>
            <div class="option-container">
                ${currentQuestion.options.map((option) => `
                    <button class="option">${option}</button>
                `).join('')}
            </div>
        `;
        startTimer(); // 타이머 시작
    } else {
        // 모든 문제를 풀었거나 틀린 횟수가 3번에 도달했을 때 처리
        clearInterval(timer); // 타이머 정지
        showResult(); // 결과 표시
    }
}

function showResult() {
    const totalQuestions = quizData.length; // 총 문제 수
    const correctAnswers = score; // 맞춘 문제 수 (score 변수 사용)
    const incorrectAnswers = incorrectAttempts; // 틀린 문제 수

    if (correctAnswers === totalQuestions) {
        quizContainer.innerHTML = `
            <h2>축하합니다! 모든 문제를 맞추셨습니다! 영화 무료 예매권 10장을 얻으셨습니다!</h2>
            <p>맞춘 문제 수: ${correctAnswers}개</p>
            <p>틀린 문제 수: ${incorrectAnswers}개</p>
            <button id="homeButton">홈으로 돌아가기</button>
            <button id="exitButton">나가기</button>
        `;
    } else {
        quizContainer.innerHTML = `
            <h2>죄송합니다. 문제를 다 푸셨지만 틀린 문제가 있었습니다. 기회를 3번 다 풀고 3번 다 틀려서 영화 무료 예매권 10장을 못드립니다^^</h2>
            <p>맞춘 문제 수: ${correctAnswers}개</p>
            <p>틀린 문제 수: ${incorrectAnswers}개</p>
            <p>다음부턴 글을 잘 확인하고 잘 읽도록 하세요~^^</p>
            <button id="homeButton">홈으로 돌아가기</button>
            <button id="exitButton">나가기</button>
        `;
    }

    // 홈 버튼 클릭 시 메인 페이지로 이동
    document.getElementById("homeButton").addEventListener("click", () => {
        window.location.href = "main.html"; // 메인 페이지 URL로 변경
    });

    // 나가기 버튼 클릭 시 event 페이지로 이동
    document.getElementById("exitButton").addEventListener("click", () => {
        window.location.href = "event.html"; // event 페이지 URL로 변경
    });
}

function startTimer() {
    let timeRemaining = timeLimit;
    timerDisplay.innerText = `남은 시간: ${timeRemaining}초`;

    timer = setInterval(() => {
        timeRemaining--;
        timerDisplay.innerText = `남은 시간: ${timeRemaining}초`;

        if (timeRemaining <= 0) {
            clearInterval(timer);
            alert("시간 초과! 다음 문제로 넘어갑니다.");
            incorrectAttempts++; // 틀린 횟수 증가
            currentQuestionIndex++; // 다음 질문으로 이동
            loadQuestion(); // 다음 질문 로드
        }
    }, 1000);
}

function handleOptionClick(event) {
    clearInterval(timer); // 선택 시 타이머 정지
    const selectedOption = event.target.innerText;
    const currentQuestion = quizData[currentQuestionIndex];

    // 정답 확인
    if (selectedOption === currentQuestion.answer) {
        score++;
        currentQuestionIndex++; // 다음 질문으로 이동
    } else {
        // 틀렸을 때 알림 및 틀린 횟수 증가
        alert("틀렸습니다.");
        incorrectAttempts++; // 틀린 횟수 증가
    }

    loadQuestion(); // 다음 질문 로드
}

// 처음 질문 로드
loadQuestion();

// 퀴즈 버튼 클릭 이벤트 리스너 추가
quizContainer.addEventListener("click", (event) => {
    if (event.target.classList.contains("option")) {
        handleOptionClick(event);
    }
});
