document.getElementById('submit-review').addEventListener('click', function() {
    const nickname = document.getElementById('nickname-input').value; // 닉네임 가져오기
    const reviewText = document.getElementById('review-input').value; // 리뷰 내용 가져오기
    const isSpoiler = document.getElementById('spoiler-checkbox').checked; // 스포일러 체크 여부
    const reviewList = document.getElementById('review-list'); // 리뷰 목록을 표시할 영역 가져오기
    const ratingValue = document.getElementById('rating-value').value; // 평점 가져오기

    // 욕설 필터링
    const badWords = ["ㅅㅂ", "ㄴㅇㅁ", "ㅂㅅ", "ㅄ", "ㄲㅈ", "개새끼", "미친년", "장애년", "씨발", "ㅆㅂ", "니애미", "ㅈㄹ", "지랄","미친놈"];
    const containsBadWords = badWords.some(word => reviewText.includes(word));

    // 욕설 포함 시 경고
    if (containsBadWords) {
        alert('부적절한 표현이 포함되어 있습니다. 다른 내용을 입력해 주세요.');
        return; // 함수 종료
    }

    if (nickname && reviewText) { // 닉네임과 리뷰가 입력되었는지 확인
        const reviewItem = document.createElement('div'); // 새로운 div 요소 생성
        reviewItem.className = 'review-item'; // CSS 클래스 추가

        // 닉네임과 평점 표시
        const nicknameWithRating = document.createElement('div');
        nicknameWithRating.className = 'nickname-rating'; // 새로운 클래스 추가
        nicknameWithRating.textContent = nickname + ' '; // 닉네임 추가

        // 평점 표시
        const ratingElement = document.createElement('div');
        ratingElement.className = 'review-rating'; // 평점 클래스 추가

        for (let i = 1; i <= 5; i++) {
            const star = document.createElement('span');
            star.className = 'star';
            star.textContent = '★'; // 별 표시
            star.style.color = i <= ratingValue ? '#FF4C4C' : '#ccc'; // 평점에 따라 색상 변경
            ratingElement.appendChild(star); // 평점에 별 추가
        }

        nicknameWithRating.appendChild(ratingElement); // 평점을 닉네임 옆에 추가
        reviewItem.appendChild(nicknameWithRating); // 닉네임과 평점을 리뷰 항목에 추가

        // 스포일러 처리
        if (isSpoiler) {
            const spoilerWrapper = document.createElement('div');
            spoilerWrapper.className = 'spoiler'; // 스포일러 클래스 추가
            spoilerWrapper.textContent = '스포일러가 포함된 리뷰입니다. 클릭하여 내용을 보세요.';

            const spoilerContent = document.createElement('div');
            spoilerContent.className = 'spoiler-content'; // 스포일러 내용 클래스 추가
            spoilerContent.textContent = reviewText; // 리뷰 내용을 스포일러 내용에 추가
            spoilerContent.style.display = 'none'; // 기본적으로 내용 숨김

            // 클릭 시 내용 토글
            spoilerWrapper.onclick = function() {
                if (spoilerContent.style.display === 'none') {
                    spoilerContent.style.display = 'block'; // 내용 보이기
                    spoilerWrapper.textContent = '스포일러가 포함된 리뷰입니다. 클릭하여 내용을 숨기세요.';
                } else {
                    spoilerContent.style.display = 'none'; // 내용 숨기기
                    spoilerWrapper.textContent = '스포일러가 포함된 리뷰입니다. 클릭하여 내용을 보세요.';
                }
            };

            reviewItem.appendChild(spoilerWrapper); // 스포일러 메시지 추가
            reviewItem.appendChild(spoilerContent); // 스포일러 내용 추가
        } else {
            const reviewContent = document.createElement('div');
            reviewContent.textContent = reviewText; // 리뷰 내용을 추가
            reviewItem.appendChild(reviewContent); // 리뷰 내용 추가
        }

        // 삭제 버튼 생성
        const deleteButton = document.createElement('button');
        deleteButton.textContent = '삭제';
        deleteButton.className = 'delete-button'; // 삭제 버튼 클래스 추가
        deleteButton.addEventListener('click', function() {
            reviewList.removeChild(reviewItem); // 리뷰 항목 삭제
        });

        reviewItem.appendChild(deleteButton); // 리뷰 항목에 삭제 버튼 추가
        reviewList.appendChild(reviewItem); // 리뷰 목록에 추가

        // 입력 필드 초기화
        document.getElementById('nickname-input').value = ''; // 닉네임 입력 필드 비우기
        document.getElementById('review-input').value = ''; // 리뷰 입력 필드 비우기
        document.getElementById('spoiler-checkbox').checked = false; // 스포일러 체크박스 초기화
        document.getElementById('rating-value').value = 1; // 평점 초기화
    } else {
        alert('닉네임과 리뷰를 입력해 주세요.'); // 입력이 없을 경우 경고
    }
});

// 별 클릭 이벤트 추가
const stars = document.querySelectorAll('.star');
stars.forEach(star => {
    star.addEventListener('click', function() {
        const value = this.getAttribute('data-value'); // 클릭한 별의 값 가져오기
        document.getElementById('rating-value').value = value; // 숨겨진 입력 필드에 값 저장

        // 선택된 별과 이전에 선택된 별의 색상 변경
        stars.forEach(s => {
            s.classList.remove('selected'); // 모든 별 초기화
            if (s.getAttribute('data-value') <= value) {
                s.classList.add('selected'); // 선택된 별에 클래스 추가
            }
        });
    });
});
