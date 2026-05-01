// 폼 제출 이벤트
$('#signup-form').on('submit', function(event) {
    event.preventDefault(); // 기본 제출 동작을 방지

    // 사용자 입력 값 가져오기
    const username = $('#username').val();
    const email = $('#email').val();
    const password = $('#password').val();

    // AJAX 요청을 통해 서버에 사용자 정보를 전송할 수 있습니다.
    // 예시: $.post('/signup', { username, email, password }, function(response) { ... });

    alert('회원가입이 완료되었습니다! 나만의 영화에 오신걸 환영합니다.');

    // 로그인 페이지로 리다이렉트
    window.location.href = 'login.html'; // 로그인 페이지의 URL로 변경하세요
});
