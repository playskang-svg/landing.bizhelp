# 안티그래비티 지시문 — 크몽 등록 후속 작업 (2026-09-08)

우선순위 순서대로 진행. 1번이 가장 급함 (크몽에 "속도" 서비스를 팔면서 내 사이트 모바일 성능이 68점이면 안 됨).

---

## 1. batterycall.kr 모바일 LCP 개선 (최우선)

```
프로젝트: ~/dev/batterycall
현재 PageSpeed 모바일 실측 (2026-09-08 09:00):
- 성능 68 / 접근성 97 / 권장사항 100 / SEO 100
- FCP 2.1s, LCP 12.8s, TBT 0ms, CLS 0, Speed Index 5.7s
- 진단: "이미지 전송 개선 예상 절감 1,943KiB" — 히어로 이미지 1개가 LCP를 전부 잡아먹고 있음. 코드(TBT 0, CLS 0)는 문제 없음.

할 일:
1. 히어로 배터리 사진 원본을 찾아 WebP(품질 75~80)로 변환, 표시 크기 기준 최대 1600px 폭으로 리사이즈. 목표 150KB 이하
2. 모바일용 별도 사이즈(800px 폭) 준비해서 srcset 또는 next/image sizes로 분기
3. 해당 이미지에 priority(preload) 지정, lazy 제외
4. 나머지 이미지도 전부 WebP + lazy loading 확인
5. 배포: node ~/dev/Agent/autopub/scripts/autopub.mjs --dir ~/dev/batterycall
6. 배포 후 https://pagespeed.web.dev/analysis?url=https://batterycall.kr 모바일 재측정
   → 성능 90+ / LCP 2.5s 이내 나오면 결과 화면 캡처해서 ~/dev/landingpage/assets/psi-batterycall.png 로 저장

완료 기준: 모바일 성능 90점 이상. 캡처 파일이 assets/에 있을 것.
캡처는 크몽 상세 이미지 7번째로 올릴 예정이므로 점수 4개(성능/접근성/권장/SEO)가 한 화면에 보이게 잘라둘 것.
```

## 2. 업종별 샘플 3종 배포 (크몽 상세설명에 "샘플 링크는 메시지로 요청" 대응용)

```
소스: ~/dev/landingpage/portfolio/demo-repair.html, demo-academy.html, demo-clinic.html
(단일 HTML, 외부 의존성 없음, Noto Sans KR 웹폰트만 추가하면 됨)

할 일:
1. 각 HTML 상단에 Google Fonts Noto Sans KR 링크 추가 (font-display: swap)
2. Cloudflare Pages 프로젝트 하나(landing-samples)에 3개를 /repair, /academy, /clinic 경로로 배포
   - 가장 단순하게: ~/dev/landingpage/portfolio/ 를 그대로 Pages 정적 배포, 파일명을 repair/index.html 식으로 폴더화
3. 배포 URL 3개를 ~/dev/landingpage/portfolio/README.md 에 기록
4. 각 URL PageSpeed 모바일 측정 → 3개 모두 95+ 확인 (정적 HTML이라 나와야 정상)

주의: 폼 전송은 데모이므로 실제 전송 없이 alert 또는 성공 모달만. 실존 업체명 사용 금지 (현재 가상 업체명 유지).
완료 기준: 3개 URL이 모바일에서 열리고, 하단 고정 CTA 바가 보일 것.
```

## 3. 크몽 등록 정보 백업

```
~/dev/landingpage/07_크몽_등록본_v2.md 가 실제 등록 내용이다.
가격 변경(1차→2차→정가) 시 이 파일의 표도 같이 갱신할 것.
```

---

## Claude Code용 (선택 — 1번을 Claude Code로 돌릴 때)

```
~/dev/batterycall/CLAUDE.md 를 먼저 읽어라.

목표: 모바일 PageSpeed 성능 68 → 90 이상. 원인은 히어로 이미지(약 1.9MB)로 특정됨.

손댈 파일: 히어로 섹션 컴포넌트와 public/ 아래 이미지. 레이아웃·카피는 건드리지 말 것.
제약: next/image 사용 시 Cloudflare Workers 환경에서 이미지 최적화 로더가 동작하는지 먼저 확인 (안 되면 빌드 타임에 sharp로 WebP 생성해서 정적 서빙).
배포: npm run deploy (vinext build && wrangler deploy)
완료 기준: 배포 후 PageSpeed 모바일 LCP 2.5초 이내, 성능 90+.
```
