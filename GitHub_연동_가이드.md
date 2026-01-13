# GitHub 연동 및 Netlify 배포 가이드

## 📋 사전 준비

1. **Git 설치 확인**
   - Git이 설치되어 있지 않다면: https://git-scm.com/download/win
   - 설치 후 터미널에서 `git --version` 확인

2. **GitHub 계정 준비**
   - GitHub 계정이 없다면: https://github.com/join

## 🚀 단계별 설정

### 방법 1: 기존 저장소 사용 (권장)

**기존 저장소**: https://github.com/j21h2002-cloud/webcash.git

#### 1단계: 기존 저장소 연결

1. `GitHub_기존저장소_연결.bat` 파일을 더블클릭하여 실행
2. 자동으로 기존 저장소에 연결됩니다

#### 2단계: GitHub에 푸시

1. `GitHub_푸시_기존저장소.bat` 파일을 더블클릭하여 실행
2. 자동으로 GitHub에 푸시됩니다

**또는** 터미널에서 직접 실행:

```bash
# 현재 폴더로 이동
cd "C:\Users\웹케시 이웅귀 외부망\Desktop\커서\기숙사 관리"

# 원격 저장소 연결
git remote add origin https://github.com/j21h2002-cloud/webcash.git

# 파일 추가 및 커밋
git add .
git commit -m "기숙사 관리 시스템 추가"

# 브랜치 이름을 main으로 변경
git branch -M main

# GitHub에 푸시
git push -u origin main
```

### 방법 2: 새 저장소 생성

#### 1단계: Git 초기화 (자동)

1. `GitHub_연동_설정.bat` 파일을 더블클릭하여 실행
2. 자동으로 Git 초기화 및 초기 커밋이 완료됩니다

#### 2단계: GitHub 저장소 생성

1. **GitHub 접속**: https://github.com/new
2. **저장소 정보 입력**:
   - Repository name: `dormitory-management` (또는 원하는 이름)
   - Description: `기숙사 관리 시스템`
   - Public 또는 Private 선택
   - **"Initialize this repository with a README" 체크 해제** (이미 파일이 있으므로)
3. **"Create repository" 클릭**

#### 3단계: GitHub에 연결 및 푸시

터미널(또는 Git Bash)에서 다음 명령어 실행:

```bash
# 현재 폴더로 이동
cd "C:\Users\웹케시 이웅귀 외부망\Desktop\커서\기숙사 관리"

# 원격 저장소 연결 (아래 URL을 본인의 저장소 URL로 변경)
git remote add origin https://github.com/[사용자명]/[저장소명].git

# 브랜치 이름을 main으로 변경
git branch -M main

# GitHub에 푸시
git push -u origin main
```

**또는** `GitHub_푸시.bat` 파일을 실행 (먼저 원격 저장소를 설정해야 함)

### 4단계: Netlify 배포

1. **Netlify 접속**: https://app.netlify.com
2. **로그인** (GitHub 계정으로 로그인 권장)
3. **"Add new site" → "Import an existing project"** 클릭
4. **GitHub 선택** → 저장소 선택
5. **빌드 설정**:
   - Build command: **(비워두기)**
   - Publish directory: `.` (점 하나)
6. **"Deploy site" 클릭**

### 5단계: 배포 완료 확인

- 배포가 완료되면 `https://[랜덤이름].netlify.app` URL이 생성됩니다
- 이 URL로 접속하여 사이트가 정상 작동하는지 확인

## 💾 데이터 저장 기능

현재 저장 기능은 다음과 같이 작동합니다:

1. **저장 버튼**: JSON 파일로 다운로드
2. **백업 버튼**: localStorage에 최근 10개 백업 저장
3. **복원 버튼**: JSON 파일에서 데이터 복원

### 향후 개선 방안

- Netlify Functions를 사용하여 GitHub API로 자동 저장
- 또는 GitHub Gist API를 사용하여 데이터 저장
- 현재는 수동으로 JSON 파일을 GitHub에 업로드하거나, `GitHub_푸시.bat`로 데이터 파일을 커밋/푸시

## 🔄 업데이트 방법

데이터를 변경한 후 GitHub에 저장하려면:

1. **저장 버튼** 클릭하여 JSON 파일 다운로드
2. 다운로드한 JSON 파일을 프로젝트 폴더에 `data.json`으로 저장
3. **기존 저장소 사용 시**: `GitHub_푸시_기존저장소.bat` 실행
4. **새 저장소 사용 시**: `GitHub_푸시.bat` 실행

또는 직접 Git 명령어 사용:

```bash
git add .
git commit -m "데이터 업데이트"
git push
```

## 📁 저장소 구조 (기존 저장소 사용 시)

기존 저장소 `webcash`에 여러 프로젝트를 저장할 수 있습니다:

```
webcash/
├── 시설유지보수관리/     (기존 프로젝트)
│   └── ...
└── 기숙사관리/           (새 프로젝트)
    ├── index.html
    ├── login.html
    ├── static/
    └── ...
```

또는 루트에 직접 저장:

```
webcash/
├── 시설유지보수관리 관련 파일들
├── index.html           (기숙사 관리)
├── login.html
└── ...
```

## 📝 주의사항

1. **GitHub Personal Access Token**: 푸시 시 인증이 필요할 수 있습니다
   - GitHub → Settings → Developer settings → Personal access tokens → Generate new token
   - `repo` 권한 선택

2. **Netlify 자동 배포**: GitHub에 푸시하면 Netlify가 자동으로 재배포합니다

3. **데이터 보안**: 민감한 정보는 GitHub에 올리지 마세요 (Private 저장소 사용 권장)

---

**문제 발생 시**: 
- Git 명령어 오류는 터미널에서 직접 실행해보세요
- Netlify 배포 오류는 Netlify 대시보드의 "Deploy log" 확인
