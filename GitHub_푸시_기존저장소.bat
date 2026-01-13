@echo off
chcp 65001 >nul
echo ========================================
echo GitHub에 푸시 (기존 저장소)
echo 저장소: https://github.com/j21h2002-cloud/webcash.git
echo ========================================
echo.

cd /d "%~dp0"

echo [1/4] 원격 저장소 확인 중...
git remote -v
if %errorlevel% neq 0 (
    echo [오류] Git 저장소가 초기화되지 않았습니다.
    echo GitHub_기존저장소_연결.bat을 먼저 실행하세요.
    pause
    exit /b 1
)

echo [2/4] 변경사항 추가 중...
git add .

echo [3/4] 커밋 메시지를 입력하세요 (Enter 시 기본 메시지 사용):
set /p commit_msg="커밋 메시지: "
if "%commit_msg%"=="" set commit_msg=기숙사 관리 시스템 추가/업데이트

echo 커밋 생성 중...
git commit -m "%commit_msg%"
if %errorlevel% neq 0 (
    echo [경고] 커밋 실패. 변경사항이 없을 수 있습니다.
)

echo [4/4] GitHub에 푸시 중...
git branch -M main 2>nul
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo 푸시 완료!
    echo ========================================
    echo.
    echo 저장소 주소: https://github.com/j21h2002-cloud/webcash.git
) else (
    echo.
    echo [오류] 푸시 실패
    echo.
    echo 가능한 원인:
    echo 1. GitHub 인증이 필요할 수 있습니다.
    echo    - GitHub Personal Access Token이 필요할 수 있습니다.
    echo.
    echo 2. 원격 저장소가 설정되지 않았을 수 있습니다.
    echo    - GitHub_기존저장소_연결.bat을 먼저 실행하세요.
    echo.
    echo 3. 브랜치 이름이 다를 수 있습니다.
    echo    - git branch -M main 명령어로 브랜치 이름을 변경하세요.
)

echo.
pause
