$(document).ready(function() {
    // 로컬 스토리지에서 사용자 정보 가져오기
    const username = localStorage.getItem('username');
    const email = localStorage.getItem('email');

    if (username && email) {
        // 자동으로 로그인 처리
        alert(`${username}님, 자동으로 로그인되었습니다!`);
        
        // 여기서 로그인 성공 후 메인 페이지로 리다이렉트할 수 있습니다.
        window.location.href = 'main.html'; // 메인 페이지의 URL로 변경하세요
    }
});
