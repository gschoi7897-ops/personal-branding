# 개인 브랜딩 모바일 랜딩 페이지

> 모바일 최적화 개인 브랜딩 페이지 — 순수 HTML / CSS / JS

🔗 **라이브 데모:** https://gschoi7897-ops.github.io/personal-branding/

---

## 미리보기

| Hero | 커피챗 |
|------|--------|
| 이름 · 역할 · CTA 버튼 | 바텀 시트 신청 폼 |

---

## 섹션 구성

| 섹션 | 설명 |
|------|------|
| **Hero** | 이름, 역할, 배경 블롭 애니메이션, CTA |
| **About** | 아바타, 자기소개, Years / Projects / Clients 통계 |
| **Skills** | 기술 칩 + 스크롤 시 채워지는 숙련도 바 |
| **Work** | 프로젝트 카드 3개 (호버 3D 틸트) |
| **Career** | 타임라인 경력 사항 |
| **Coffee Chat** | 커피챗 신청 바텀 시트 모달 → Google Forms 연동 |
| **Contact** | 이메일 · GitHub · LinkedIn · 이력서 링크 |

---

## 기술 스택

- **HTML5** — 시맨틱 마크업
- **CSS3** — CSS 변수, 애니메이션, `backdrop-filter`, `dvh` 단위
- **Vanilla JS** — Intersection Observer, no-cors fetch
- **Google Fonts** — Noto Sans KR + Space Grotesk
- **GitHub Pages** — 배포

외부 라이브러리 · 프레임워크 **없음** (Zero dependencies)

---

## 로컬 실행

```bash
# 별도 빌드 불필요 — index.html 바로 열기
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

또는 VS Code **Live Server** 확장으로 실행

---

## 배포 (GitHub Pages)

```powershell
# 최초 1회
gh repo create personal-branding --public --source=. --remote=origin --push

# 이후 업데이트
git add .
git commit -m "변경 내용"
git push
```

push 후 1~2분 내 자동 반영됩니다.

---

## 커피챗 Google Forms 연동

`script.js` 상단의 entry ID를 실제 폼 값으로 교체하세요.

```js
body.append('entry.XXXXXXXXX', name);    // 이름
body.append('entry.XXXXXXXXX', contact); // 연락처
body.append('entry.XXXXXXXXX', msg);     // 문의 내용
```

실제 entry ID 확인 방법:
1. 구글 폼 페이지에서 `Ctrl + U` (소스 보기)
2. `entry.` 으로 검색
3. 각 필드 순서대로 ID 복사

---

## 폴더 구조

```
pr/
├── index.html   # 전체 마크업
├── style.css    # 스타일 (다크 테마, 모바일 최적화)
├── script.js    # 인터랙션 (드로어, 스크롤 애니메이션, 폼 제출)
└── README.md
```

---

## 커스터마이징

| 항목 | 위치 |
|------|------|
| 이름 · 역할 | `index.html` Hero 섹션 |
| 색상 (accent) | `style.css` `:root` 변수 |
| 프로젝트 카드 | `index.html` Work 섹션 |
| 경력 타임라인 | `index.html` Career 섹션 |
| SNS 링크 | `index.html` Contact 섹션 |

---

© 2026 김민준
