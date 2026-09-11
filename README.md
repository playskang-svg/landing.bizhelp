# landing.bizhelp — 비즈헬프 웹사이트

운영 주소: https://landing.bizhelp.kr

웹사이트 소스는 `web/`, 빌드 결과는 `dist/`이며 Firebase Hosting 프로젝트·사이트 `landing-bizhelp`에 배포합니다. 기본 Hosting 주소는 https://landing-bizhelp.web.app 입니다. Node.js 22 이상에서 `npm ci`, `npm run check`, `npm run build`로 로컬 검증합니다. 자세한 개발·검증 방법은 [WEBSITE.md](WEBSITE.md)를 확인하세요.

GitHub 저장소: https://github.com/playskang-svg/landing.bizhelp (비공개). 브랜치 → PR 검증 → `main` 머지 → GitHub Actions의 Firebase 배포 → 공개 파일·커밋 확인 순서로 동작합니다. 작업 전 `git pull origin main`으로 동기화하고 변경 파일을 확인하여 커밋·푸시합니다. Cloudflare Workers 배포 설정은 제거했습니다.

`npm run deploy`는 GitHub CLI로 원격 `main`의 배포 워크플로를 수동 실행합니다. 로컬 미커밋 변경을 배포하지 않으므로 변경사항은 먼저 커밋·푸시하세요. 수동 실행 요청 성공과 실제 배포 성공은 다릅니다. [Actions 실행 결과](https://github.com/playskang-svg/landing.bizhelp/actions/workflows/deploy.yml)를 확인하세요.

최초 인증: GitHub OIDC로 `github-hosting@landing-bizhelp.iam.gserviceaccount.com`에 한시적으로 인증합니다. 서비스계정의 장기 키나 로컬 로그인 토큰을 GitHub에 저장하지 않습니다. `scripts/setup-github-oidc.mjs`를 인자 없이 실행하면 프로젝트·권한·저장소 조건을 확인할 수 있습니다. IAM 설정 승인 후 `--apply`로 등록하고 저장소 변수 `FIREBASE_OIDC_READY=true`를 설정합니다. 이 변수가 준비되기 전에는 배포 전 단계에서 명시적으로 실패합니다.

도메인 이전은 `autopub_f`의 `firebase-domain.mjs`로 처리합니다. DNS 제공자는 Cloudflare이며 대상 호스트의 DNS를 Firebase로 연결합니다. Hosting 배포 인증과 DNS 수정 인증은 별개입니다. DNS 연결·인증서 완료 후 저장소 변수 `VERIFY_CUSTOM_DOMAIN=true`를 켜면 매 배포에서 `landing.bizhelp.kr`도 검증합니다.

아래는 보관 중인 기존 서비스 등록 자료입니다.

# landingpage — 크몽 랜딩페이지 제작 서비스 등록 자료

작성일: 2026-09-07 / 프로젝트 코드: P01 (크몽 첫 매출)

## 폴더 구조
```
landingpage/
├── README.md                   ← 지금 이 문서 (등록 순서 + 리스크 체크)
├── ANTIGRAVITY_지시문.md
├── 01_서비스제목.md             ← 제목 후보 5개
├── 02_가격패키지.md             ← STANDARD/DELUXE/PREMIUM + 추가옵션
├── 03_서비스상세설명.md          ← 상세페이지 본문 (복붙용)
├── 04_FAQ.md                   ← FAQ 3(+2)개
├── 05_썸네일기획.md             ← 썸네일 3컨셉 + 이미지 순서 가이드
├── 06_문의응대플레이북.md        ← 메시지 문의 유형별 답장 템플릿
├── assets/                     ← 썸네일 원본·PageSpeed 캡처 등 이미지
└── portfolio/                  ← 크몽 등록용 포트폴리오 데모 페이지
```

## 등록 진행 순서
1. `02_가격패키지.md` 먼저 크몽 폼에 입력 (패키지가 확정돼야 상세설명 톤이 안 흔들림)
2. `01_서비스제목.md` 1순위 제목 입력
3. `03_서비스상세설명.md` 본문 복붙
4. `04_FAQ.md` 복붙
5. `05_썸네일기획.md` A안으로 썸네일 제작 → 업로드
6. **포트폴리오 3종 먼저 만들어 올릴 것** ← 이게 없으면 승인돼도 문의가 안 온다

---

## ⚠️ 등록 전 반드시 확인할 리스크

### 1. "0.1초" 표현은 그대로 쓰면 위험하다
- 실제로 **LCP(화면에 보이기까지) 0.1초는 물리적으로 불가능**하다. 네트워크 왕복만으로도 그 이상 걸린다.
- 0.1초대가 가능한 건 **TTFB(서버 첫 응답)**뿐이다.
- 그래서 본문에는 `TTFB 0.1초대 / 화면 1초 이내`로, 썸네일에는 `0.3초`로 조정해 두었다.
- **근거 확보 방법**: 포트폴리오 페이지를 실제 배포한 뒤 PageSpeed Insights·WebPageTest 실측 캡처를 `assets/`에 저장하고 상세페이지 2번 이미지로 넣을 것. 숫자를 주장하려면 캡처가 있어야 분쟁이 안 난다.

### 2. "평생 무료 호스팅"은 조건부 문구가 필요하다
- Vercel·Cloudflare의 무료 티어 정책은 언제든 바뀔 수 있다. 무조건 '평생'을 약속하면 나중에 환불 분쟁 사유가 된다.
- 본문·FAQ에 `무료 플랜 기준, 대형 트래픽 초과 시 사전 안내` 문구를 이미 넣어뒀다. **이 문구는 삭제하지 말 것.**

### 3. 타사 서비스명 직접 비교는 피할 것
- 제목·썸네일에 `아임웹`, `윅스` 등 실명을 넣으면 비교광고로 신고당할 수 있다. 본문에서 "웹빌더", "노코드 툴"로 일반화해 두었다.

### 4. 크몽 외부 연락처 금지
- 상세페이지·FAQ에 이메일, 카톡 ID, 전화번호, 자사 도메인(adbles.com 등)을 절대 넣지 말 것. 즉시 반려 사유다.
- 모든 상담 유도는 "크몽 메시지"로만 표현되어 있다.

### 5. 통계 인용
- "53% 이탈" 같은 구체 수치는 출처 확인 없이 쓰지 않았다. 인용하려면 Google/Think with Google 원문 링크를 확보한 뒤 사용할 것.

---

## 등록 현황 (2026-09-08)
- 크몽 gig #818041 **심사 제출 완료** (2026-09-08, 승인 대기 · 크몽 안내 영업일 7일)
- 등록 내용 원본: `07_크몽_등록본_v2.md`
- 이미지 8장: `assets/` (썸네일 652x488 + 상세 6장)
- 샘플 HTML 3종: `portfolio/` (배포는 안티그래비티)
- batterycall.kr 모바일 PSI 68점 → **LCP 개선 필요** (ANTIGRAVITY_지시문.md 1번)

## 다음에 할 일 (승인 전)
- [ ] 포트폴리오 데모 3종 제작 및 배포 (`portfolio/`)
      → 추천 업종: 집수리/인테리어, 학원·교육, 병의원·클리닉 (검색 수요 높고 랜딩 수요 큼)
- [ ] 각 데모의 PageSpeed 실측 캡처 저장 (`assets/`)
- [ ] 썸네일 A안 제작 (1000x800)
- [ ] 크몽 전문가 프로필 작성 (개발자 이력 강조)
- [ ] 첫 3건 20% 할인 쿠폰 세팅
