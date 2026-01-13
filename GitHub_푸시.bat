@echo off
chcp 65001 >nul
echo ========================================
echo GitHub에 푸시
echo ========================================
echo.

cd /d "%~dp0"

echo 변경사항 추가 중...
git add .

echo 커밋 메시지를 입력하세요 (Enter 시 기본 메시지 사용):
set /p commit_msg="커밋 메시지: "
if "%commit_msg%"=="" set commit_msg=Update: 기숙사 관리 시스템 업데이트

echo 커밋 생성 중...
git commit -m "%commit_msg%"

echo GitHub에 푸시 중...
git push

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo 푸시 완료!
    echo ========================================
) else (
    echo.
    echo [오류] 푸시 실패
    echo 원격 저장소가 설정되지 않았을 수 있습니다.
    echo GitHub_연동_설정.bat을 먼저 실행하세요.
)

echo.
pause
