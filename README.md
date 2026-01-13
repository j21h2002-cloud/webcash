# 기숙사 관리 시스템

웹 기반 기숙사 거주자 관리 시스템

## 🚀 사용 방법

1. **브라우저에서 `index.html` 파일 열기**
   - 파일 탐색기에서 `index.html` 파일을 더블클릭
   - 또는 브라우저에 드래그 앤 드롭

2. **로그인**
   - 아이디: `admin` / 비밀번호: `admin123`
   - 또는 아이디: `user` / 비밀번호: `user123`

## 📋 주요 기능

- 📊 **대시보드**: 통계 카드, 이용현황 테이블
- 🏠 **시설 관리**: 시설 목록, 이력 관리
- 👥 **거주자 관리**: 거주자 목록, 이력 관리
- ⚙️ **사용자 관리**: 사용자 목록
- 📤 **업로드**: 엑셀 파일 업로드
- 📋 **업로드양식**: 데이터 양식 다운로드
- 💾 **백업**: 데이터 백업 (최근 10개)
- ♻️ **복원**: 데이터 복원
- 💾 **저장**: 현재 데이터를 JSON 파일로 저장

## 📁 파일 구조

```
기숙사 관리/
├── index.html              메인 HTML 파일
├── login.html              로그인 페이지
├── logo.png                로고 이미지
├── static/
│   ├── css/
│   │   ├── style.css      스타일시트
│   │   └── login.css      로그인 스타일시트
│   └── js/
│       ├── app.js         JavaScript (메인)
│       └── login.js       JavaScript (로그인)
└── README.md               이 파일
```

## 🌐 배포

### Netlify 배포

1. GitHub에 프로젝트 푸시
2. Netlify에서 "Add new site" → "Import an existing project"
3. GitHub 저장소 선택
4. 빌드 설정:
   - Build command: (비워두기)
   - Publish directory: `.`
5. "Deploy site" 클릭

## 📝 데이터 저장

- **저장 버튼**: 현재 데이터를 JSON 파일로 다운로드
- **백업 버튼**: localStorage에 최근 10개 백업 저장
- **복원 버튼**: JSON 파일에서 데이터 복원

---

**참고**: 정적 HTML 버전으로 서버 없이 작동합니다.
