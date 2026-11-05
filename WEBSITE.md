# 비즈헬프 랜딩페이지

실제 서비스 소스는 `web/`, 배포 결과물은 `dist/`입니다. 기존 참고 자료·이미지·샘플은 보존했습니다. 운영 주소 `https://landing.bizhelp.kr`은 Cloudflare Worker `adbles-landing-studio`가 제공합니다. 문자 작성 링크만 제공하며 사이트가 문자를 대신 발송하지는 않습니다.

## 실행

Node.js 22 이상에서 `npm ci`로 프로젝트를 준비합니다. 개발·빌드 스크립트는 Node.js 기본 모듈만 사용합니다. 배포에는 `wrangler.jsonc`의 기존 Worker 설정을 사용합니다.

```sh
cd /Users/sgk/dev/landingpage
npm ci
npm run dev
```

`http://127.0.0.1:4173`에서 확인합니다. 다른 포트가 필요하면 `PORT=4180 npm run dev`로 실행합니다.

```sh
npm run build
npm run preview
```

`dev`와 `preview`는 같은 포트를 쓰므로 하나씩 실행합니다. 정적 호스팅의 배포 폴더는 `dist/`입니다. 전체 프로젝트 폴더를 공개하면 내부 작업 자료까지 노출되므로 반드시 `dist/`만 배포합니다.

## 파일

- `web/index.html`: 랜딩페이지 구조·카피·패키지·체크 양식
- `web/styles.css`: PC·태블릿·모바일 반응형 디자인
- `web/redesign.css`: 비즈헬프의 차콜·코럴 색상과 개편된 레이아웃
- `web/gallery.js`: 업종 탭, 이전·다음, 키보드 방향키로 샘플 전환
- `web/app.js`: 체크 항목→문자 생성, iOS/Android 링크 분기, 복사·초기화
- `web/interior/index.html`, `web/repair/index.html`: 인테리어·집수리 업종 광고 랜딩. 상담 버튼은 `m.bizhelp.kr`로 UTM과 함께 연결
- `web/industry.css`, `web/industry.js`: 두 업종 랜딩 공용 디자인·동작(히어로 영상/슬라이드, 폰 목업, 스크롤 등장, 작업 전·후 슬라이더, GA4 CTA 이벤트)
- `web/assets/industry/`: 업종 랜딩 전용 이미지와 화면 예시. 출처는 `concepts/bizhelp/ASSETS.md`
- `web/robots.txt`, `web/sitemap.xml`: `landing.bizhelp.kr` 검색엔진 접근·주소 안내
- `web/assets/`: 로컬 폰트와 네 업종 디자인 예시 이미지
- `concepts/bizhelp/`: 인테리어·필라테스·교육·카페 시안 HTML/CSS, 이미지 생성 원본 및 제작 기록. 배포 대상 아님
- `scripts/render-concepts.mjs`: 시안을 브라우저에서 렌더링해 사례 이미지 생성
- `scripts/render-mockups.mjs`: 업종 랜딩의 폰 화면 예시(가상 브랜드)를 렌더링
- `scripts/build.mjs`, `scripts/serve.mjs`: 의존성 없는 빌드·미리보기 서버
- `scripts/verify.mjs`: 브라우저 기능 검증
- `qa/`: 화면 캡처와 검증 결과. 배포 대상 아님

## 디지털 명함 예시

홈페이지에서 앞뒤 문구, 이름, 직함, 연락처를 바꾸며 명함을 체험할 수 있습니다. 예시 QR과 공유 링크는 이 홈페이지의 명함 소개로 연결됩니다. 고객용 명함은 개별 주소와 QR로 제작하며, 실제 공유나 문자 전송은 이용자가 앱에서 완료합니다. 제작 범위와 비용은 상담에서 정합니다.

## 문의 동작

수신 번호는 **010-5516-0301**입니다. 개발자가 직접 개발 업무를 진행하므로 전화를 받기 어려울 수 있다는 안내를 문의 양식과 하단에 표시합니다. 체크된 페이지 유형·필요 기능·선택 패키지·희망 일정·요청사항이 비즈헬프 문자 본문에 반영됩니다. 서버 제출, 저장, 분석 추적은 없습니다. 문의 버튼은 문자 작성 앱만 열며 사용자가 전송해야 접수됩니다. 긴 본문은 기기·통신사에 따라 장문 문자로 처리될 수 있습니다.

PC 또는 문자 앱 연결이 없는 환경에서는 복사 버튼을 사용합니다. 클립보드 권한이 없으면 텍스트 선택 상태로 전환해 수동 복사를 안내합니다. JavaScript가 꺼져 있어도 문자 문의 및 전화 링크를 사용할 수 있습니다.

기본 연락처를 변경할 때에는 `web/app.js`의 `phone`과 `web/index.html`의 전화번호 표기·기본 링크·메타 설명을 함께 변경합니다.

## 내용 및 에셋 출처

- 독립적인 랜딩페이지 제작 서비스입니다. 기본 페이지는 현재 무료 제공하며 맞춤·확장 제작은 각각 249,000 / 490,000원부터 시작하고 최종 제작 범위·비용·일정은 상담 후 확정합니다. 외부 판매 플랫폼의 등록·프로모션 조건을 안내하지 않습니다.
- 디자인 예시: 직접 작성한 `concepts/bizhelp/designs.html`의 네 가상 브랜드 화면. 인테리어·필라테스·교육·카페 각각 다른 색상·서체·구성으로 제작했습니다. 외부 바로가기 없이 작은 갤러리에서 한 장씩 전환해 봅니다. 실제 납품 실적으로 표시하지 않습니다.
- 사례 사진: 내장 image_gen 도구로 생성한 업종별 사진 아틀라스를 CSS로 배치한 뒤 실제 HTML 화면을 캡처했습니다. 원본 및 생성 프롬프트는 `concepts/bizhelp/ASSETS.md`를 참고하세요.
- 폰트: Pretendard v1.3.9, SIL Open Font License 1.1. 라이선스는 `web/assets/Pretendard-LICENSE.txt`. 페이지에 쓰는 문자로 서브셋하여 약 2MB를 79KB로 줄이고 예약 폰트 이름 조건에 따라 수정본 이름은 AdblesSans로 변경했습니다. 원본은 `assets/PretendardVariable.original.woff2`에 보관합니다. 추가 문자는 시스템 폰트로 표시됩니다. 카피 변경 후 필요하면 `fonttools`, `brotli`를 설치하고 `python3 scripts/subset-font.py`로 다시 생성합니다.

## 검증

```sh
npm run build
PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs node scripts/verify.mjs
```

또는 로컬에 Playwright가 있으면 `node scripts/verify.mjs`를 실행합니다. 검증 서버 기본 주소는 `http://127.0.0.1:4173`, 변경 시 `TEST_URL`을 지정합니다. DNS 전파 중 특정 IP로 검증하려면 `HOST_RESOLVER_RULES="MAP landing.bizhelp.kr <IP>"`를 함께 지정합니다. 320/390/768/1024/1440px 가로 넘침, 이미지 로딩, 체크·패키지·초기화, 한글 및 줄바꿈 인코딩, 복사 성공·권한 실패, FAQ, iPhone 문자 링크, JavaScript 비활성화 안내를 확인합니다. 실제 휴대폰 문자 앱의 수신·발송 확인은 포함하지 않습니다.

## 배포 인계

`.github/workflows/deploy.yml`이 `main` 푸시를 받아 검증·빌드 후 `wrangler.jsonc`의 Worker `adbles-landing-studio`에 `dist/`를 배포합니다. 운영 도메인은 `https://landing.bizhelp.kr`입니다. PR은 검증만 실행합니다. GitHub Actions가 결제·사용 한도 문제로 실행되지 않을 때는 `main` 머지 후 인증된 로컬 Wrangler에서 같은 설정을 배포하고 라이브 검증을 실행합니다.

배포 전 `git pull origin main`으로 동기화하고 검증 후 변경사항을 브랜치에 커밋·푸시하여 PR로 머지합니다. 이미 푸시한 원격 `main`을 수동 재배포하려면 GitHub CLI 인증이 된 로컬에서 다음 명령을 실행합니다.

```sh
cd /Users/sgk/dev/landingpage
npm run deploy
```

워크플로는 배포 후 `npm run verify:live`로 운영 도메인의 공개 파일과 빌드 결과를 대조합니다. `/deployment.json`의 커밋 SHA도 대조하므로 이전 버전의 HTTP 200만으로 완료 처리하지 않습니다. 모바일 문의 버튼, 문자 수신번호, 복사 기능 검증은 위 브라우저 검증 명령을 사용합니다.
