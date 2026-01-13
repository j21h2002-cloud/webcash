@echo off
chcp 65001 >nul
echo ========================================
echo GitHub 연동 설정 시작
echo ========================================
echo.

cd /d "%~dp0"

echo [1/5] Git 초기화 중...
git init
if %errorlevel% neq 0 (
    echo [오류] Git이 설치되어 있지 않습니다.
    echo Git을 설치해주세요: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo [2/5] Git 사용자 정보 설정 중...
git config user.name "Webcash User"
git config user.email "user@webcash.com"

echo [3/5] 파일 추가 중...
git add .

echo [4/5] 초기 커밋 생성 중...
git commit -m "Initial commit: 기숙사 관리 시스템"
if %errorlevel% neq 0 (
    echo [경고] 커밋 실패. 이미 커밋된 파일이 있을 수 있습니다.
)

echo.
echo ========================================
echo Git 초기화 완료!
echo ========================================
echo.
echo 다음 단계:
echo 1. GitHub에서 새 저장소 생성
echo    - https://github.com/new 접속
echo    - 저장소 이름 입력 (예: dormitory-management)
echo    - "Create repository" 클릭
echo.
echo 2. 아래 명령어를 실행하여 GitHub에 연결:
echo    git remote add origin https://github.com/[사용자명]/[저장소명].git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 3. Netlify 배포:
echo    - https://app.netlify.com 접속
echo    - "Add new site" → "Import an existing project"
echo    - GitHub 저장소 선택
echo    - 빌드 설정: Build command (비워두기), Publish directory: .
echo.
pause
