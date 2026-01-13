// 로그인 페이지 JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    // 모의 사용자 데이터
    const mockUsers = [
        { username: 'admin', password: 'admin123', role: 'admin' },
        { username: 'user', password: 'user123', role: 'user' }
    ];

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // 모의 로그인 검증
        const user = mockUsers.find(u => u.username === username && u.password === password);
        
        if (user) {
            // 세션 스토리지에 사용자 정보 저장
            sessionStorage.setItem('currentUser', JSON.stringify({
                username: user.username,
                role: user.role
            }));
            
            // 메인 페이지로 이동
            window.location.href = 'index.html';
        } else {
            errorMessage.textContent = '아이디 또는 비밀번호가 올바르지 않습니다.';
            errorMessage.style.display = 'block';
        }
    });
});
