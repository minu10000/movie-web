document.getElementById('seat-selection').addEventListener('click', function(event) {
    // 클릭한 요소가 좌석 클래스인 경우
    if (event.target.classList.contains('seat') && !event.target.classList.contains('booked')) {
        event.target.classList.toggle('selected'); // 좌석 선택 토글
        updateSelectedSeatsCount(); // 선택한 좌석 수 업데이트
    }
});

document.getElementById('confirm-booking').addEventListener('click', function() {
    const selectedSeats = Array.from(document.querySelectorAll('.seat.selected')).map(seat => seat.dataset.seat);
    const selectedMovie = document.getElementById('movie-select').value;
    const selectedLocation = document.getElementById('location-select').value;
    const selectedTime = document.getElementById('time-select').value;

    if (selectedMovie && selectedLocation && selectedTime && selectedSeats.length > 0) {
        // 선택한 좌석을 예약 처리 (시각적 효과)
        selectedSeats.forEach(seat => {
            const seatElement = document.querySelector(`.seat[data-seat="${seat}"]`);
            seatElement.classList.add('booked');
            seatElement.classList.remove('selected');
        });

        // 예매 성공 메시지 표시
        alert('예매 성공하였습니다!'); // 알림 창으로 메시지 표시

        // 예매 완료 후 바로 main.html로 이동
        window.location.href = 'main.html'; // 메인 페이지 URL을 main.html로 설정
    } else {
        alert('영화, 장소, 상영 시간, 좌석을 모두 선택해 주세요.');
    }
});

// 선택한 좌석 수 업데이트
function updateSelectedSeatsCount() {
    const selectedSeatsCount = document.querySelectorAll('.seat.selected').length;
    document.getElementById('selected-seats-count').textContent = `선택한 좌석 수: ${selectedSeatsCount}`;
}
