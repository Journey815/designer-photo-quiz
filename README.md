# Photo Level Check

> 디자이너를 위한 사진 수준 측정 퀴즈

제품/브랜딩 촬영이 필요한 디자이너를 위한 무료 사진 실력 진단 도구입니다. 14문항을 통해 카메라 조작 기술과 구도/미학 감각을 각각 측정하고, 레벨 조합에 따른 맞춤 학습 방향을 제안합니다.

## ✨ 특징

- **14문항 · 3분 소요** — 부담 없이 빠르게
- **이메일 불필요** — 가입 없이 바로 시작
- **즉시 결과 확인** — 종합 레벨 + 영역별 분석 + 오답 해설
- **2영역 진단** — 카메라 조작(기술) × 구도/미학 별도 레벨 측정
- **맞춤 추천** — 영역별 레벨 조합에 따른 학습 방향 제시

## 🛠 기술 스택

- Vanilla HTML / CSS / JavaScript (프레임워크 없음)
- [Pretendard](https://github.com/orioncactus/pretendard) 웹폰트
- GitHub Pages 배포

## 📁 구조

```
.
├── index.html            # 단일 HTML (SPA)
├── style.css             # 디자인 시스템 + 반응형
├── js/
│   ├── app.js            # 해시 라우팅, 데이터 로드
│   ├── quiz-engine.js    # 퀴즈 상태, 채점, 레벨 판정
│   └── ui.js             # 랜딩/퀴즈/결과 렌더링
└── data/
    └── questions.json    # 14개 질문 데이터
```

## 🚀 로컬 실행

```bash
python3 -m http.server 8000
# http://localhost:8000 접속
```

## 📝 라이선스

콘텐츠와 코드 모두 자유롭게 사용하세요.
