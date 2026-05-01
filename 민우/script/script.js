let currentIndex = 0;
const slides = document.querySelector('.slides');
const totalSlides = document.querySelectorAll('.slide').length;

function showNextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlidePosition();
}

function showPreviousSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlidePosition();
}

function updateSlidePosition() {
    const offset = -currentIndex * 100;
    slides.style.transform = `translateX(${offset}%)`;
}

setInterval(showNextSlide, 3000); // 3초마다 슬라이드 변경



let currentSlide = 0;

function moveSlide(direction) {
    const movieCards = document.querySelector('.movie-cards');
    const totalSlides = document.querySelectorAll('.movie-card').length;

    currentSlide += direction;

    // 슬라이드 범위 제한
    if (currentSlide < 0) {
        currentSlide = 0;
    } else if (currentSlide >= totalSlides) {
        currentSlide = totalSlides - 1;
    }

    // 슬라이드 이동
    const offset = -currentSlide * (200 + 20); // 카드 너비 + 카드 간의 여백
    movieCards.style.transform = `translateX(${offset}px)`;
}




document.getElementById('search-button').addEventListener('click', function() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const movieCards = document.querySelectorAll('.movie-card');

    movieCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        if (title.includes(query)) {
            card.style.display = 'block'; // 검색어와 일치하면 보이기
        } else {
            card.style.display = 'none'; // 검색어와 일치하지 않으면 숨기기
        }
    });
});


// 영화 목록 예시 (여기에 실제 영화 목록을 추가할 수 있습니다)
const movieList = [
  '베놈: 렛 데어 비 카니지',
    '날씨의 아이',
    '흑백 요리사',
    '나의 히어로 아카데미아 더 무비: 유어 넥스트',
    '오징어게임2',
    '스즈메의 문단속',
    '너의 이름은',
    '조커',
    '베트맨',
    '로건',
    '하이큐',
];

// 검색 기능 구현
document.getElementById('search-input').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') { // Enter 키가 눌렸을 때
        const searchTerm = this.value.toLowerCase(); // 입력된 검색어를 소문자로 변환
        const reviewList = document.getElementById('review-list'); // 리뷰 목록을 표시할 영역 가져오기

        // 기존 리뷰 항목 모두 제거
        reviewList.innerHTML = '';

        // 영화 목록 필터링
        const filteredMovies = movieList.filter(movie => movie.toLowerCase().includes(searchTerm));

        // 필터링된 영화 목록을 화면에 표시
        filteredMovies.forEach(movie => {
            const movieItem = document.createElement('div');
            movieItem.textContent = movie; // 영화 제목 추가
            reviewList.appendChild(movieItem); // 리뷰 목록에 추가
        });

        // 필터된 영화가 없을 경우 메시지 추가
        if (filteredMovies.length === 0) {
            const noResults = document.createElement('div');
            noResults.textContent = '검색 결과가 없습니다.';
            reviewList.appendChild(noResults);
        }
    }
});


let currentEventIndex = 0;

function moveEventSlide(direction) {
    const slides = document.querySelector('.event-slides');
    const totalSlides = document.querySelectorAll('.event-slide').length;

    currentEventIndex += direction;

    if (currentEventIndex < 0) {
        currentEventIndex = totalSlides - 1; // 마지막 슬라이드로 이동
    } else if (currentEventIndex >= totalSlides) {
        currentEventIndex = 0; // 첫 번째 슬라이드로 이동
    }

    const offset = -currentEventIndex * 100; // 슬라이드 이동 계산
    slides.style.transform = `translateX(${offset}%)`;
}

// 자동 슬라이드 기능 (5초 간격)
setInterval(() => {
    moveEventSlide(1);
}, 5000);
