@echo off
chcp 65001 >nul
echo ========================================
echo 기존 GitHub 저장소 연결
echo 저장소: https://github.com/j21h2002-cloud/webcash.git
echo ========================================
echo.

cd /d "%~dp0"

echo [1/4] Git 초기화 확인 중...
if not exist ".git" (
    echo Git 초기화 중...
    git init
    if %errorlevel% neq 0 (
        echo [오류] Git이 설치되어 있지 않습니다.
        echo Git을 설치해주세요: https://git-scm.com/download/win
        pause
        exit /b 1
    )
) else (
    echo Git 저장소가 이미 초기화되어 있습니다.
)

echo [2/4] Git 사용자 정보 설정 중...
git config user.name "Webcash User"
git config user.email "user@webcash.com"

echo [3/4] 원격 저장소 연결 중...
git remote remove origin 2>nul
git remote add origin https://github.com/j21h2002-cloud/webcash.git
if %errorlevel% neq 0 (
    echo [경고] 원격 저장소 연결 실패. 이미 연결되어 있을 수 있습니다.
)

echo [4/4] 원격 저장소 정보 확인 중...
git remote -v

echo.
echo ========================================
echo 원격 저장소 연결 완료!
echo ========================================
echo.
echo 다음 단계:
echo 1. 파일 추가 및 커밋:
echo    git add .
echo    git commit -m "기숙사 관리 시스템 추가"
echo.
echo 2. GitHub에 푸시:
echo    git branch -M main
echo    git push -u origin main
echo.
echo 또는 GitHub_푸시.bat 파일을 실행하세요.
echo.
pause
