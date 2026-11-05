# 비즈헬프 업종별 디자인 예시 제작 기록

2026-09-09. 네 화면 모두 가상 브랜드로 만든 제작 예시이며 실제 고객 실적이 아닙니다. 외부 사이트 바로가기는 제공하지 않습니다.

## 파일

- `industry-atlas.png`: 내장 `image_gen` 도구로 생성한 사진 원본. 웹사이트에는 직접 배포하지 않습니다.
- `designs.html`, `designs.css`: 네 업종의 시안 소스. 각 화면 크기는 1200×850.
- `ConceptFont.woff2`: 수정하지 않은 Pretendard 원본. 라이선스는 `../../web/assets/Pretendard-LICENSE.txt`.
- `../../web/assets/concepts/interior.jpg`: 온결 인테리어. 크림색·큰 공간 사진·차분한 제목.
- `../../web/assets/concepts/pilates.jpg`: 블룸 필라테스. 세이지색·아치형 사진·수업 구분.
- `../../web/assets/concepts/academy.jpg`: 물음 러닝랩. 코발트색·노란 강조·학습 단계.
- `../../web/assets/concepts/cafe.jpg`: 낮의 여백 카페. 브라운색·세리프 제목·커피·베이크 사진.

## 생성 프롬프트

Built-in image_gen, new image, no reference input, no API fallback.

> Generate ONE photographic texture atlas asset for four fictional industry website design concepts. Exact layout: 2 by 2 equal square quadrants, edge to edge, no gutters, no borders, total square image. TOP LEFT: upscale minimalist Korean apartment living room, warm travertine floor, cream bouclé sofa, low walnut coffee table, sculptural lamp, large window, editorial architecture photography. TOP RIGHT: quiet boutique Pilates studio with wooden reformers, warm white curtains and pale sage walls, natural morning light, no people. BOTTOM LEFT: stylish bright modern learning studio, cobalt-blue modular chairs, pale ivory shared study table with notebooks, window daylight, no people. BOTTOM RIGHT: artisan cafe still life, white ceramic espresso cup and freshly baked croissant on warm chestnut wooden table, moody chocolate-brown light. Photorealistic commercial editorial photography, refined textures, rich but restrained colors. Each photo independent and precisely contained in its own quadrant. No text, no letters, no logos, no watermark, no UI. This is one composite source texture to be used via CSS positioning in website concept previews. Save the generated image and return its local file path.

## 이미지 다시 만들기

프로젝트 루트에서 Playwright 모듈 경로를 지정해 실행합니다. 기존 시안 이미지를 현재 HTML 화면으로 갱신합니다.

```sh
PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs node scripts/render-concepts.mjs
```

브라우저는 백그라운드에서 실행되며 사용자 화면을 띄우지 않습니다. 갤러리 설명에는 전체 페이지 기획 방향을 함께 기재했습니다.

---

# 업종 광고 랜딩 자산 (`web/assets/industry/`)

2026-11-05. `/interior/`, `/repair/` 광고 랜딩에서 쓰는 이미지와 화면 예시입니다.

## 사진

`web/preview/`의 시안용 원본 사진을 ffmpeg로 webp 변환해 재사용했습니다. 원본은 저장소에 그대로 둡니다.

| 파일 | 원본 | 쓰임 |
|---|---|---|
| `repair-hero-1~3.webp` | `cheonan-bangyeok/img2`, `cheonan-dobae/before`, `cheonan-dobae/hero` | 집수리 히어로 배경 3장. CSS로 느린 줌·교차 전환 |
| `repair-hero-poster.webp` | `repair-hero-1` 복사 | OG 이미지·미리 불러오기 |
| `repair-before/after.webp` | `cheonan-dobae/before`, `after` | 작업 전·후 슬라이더 |
| `repair-work.webp` | `cheonan-bangyeok/img2` | 집수리 마무리 CTA 배경 |
| `repair-room.webp` | `cheonan-aircon/hero` | 화면 예시 안 사례 사진 |
| `interior-living.webp` | `cheonan-dobae/hero` | 인테리어 마무리 CTA 배경 |
| `interior-detail.webp` | `cheonan-aircon/after` | 화면 예시 안 사례 사진 |
| `interior-hero-poster.webp` | `web/assets/hero-cinematic.mp4` 0.2초 프레임 | 인테리어 히어로 포스터·OG |

인테리어 히어로 영상은 기존 `web/assets/hero-cinematic.mp4`를 그대로 씁니다.

## 화면 예시 (폰 목업)

`mock-interior.webp`, `mock-repair.webp`는 가상 브랜드 **온결 인테리어**, **한결설비**로 만든 모바일 화면입니다.
실제 납품 사례가 아니며 페이지에도 그렇게 표기합니다. 소스는 `mockups.html`, `mockups.css`.

```sh
PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs node scripts/render-mockups.mjs
# /tmp 에 png가 생기면 webp로 변환
ffmpeg -i /tmp/claude-0/mock-interior.png -quality 80 web/assets/industry/mock-interior.webp
```

## 폰트

랜딩 문구를 바꾼 뒤에는 서브셋 폰트를 다시 만들어야 합니다. 빠진 글자는 시스템 폰트로 떨어집니다.

```sh
pip install fonttools brotli
python3 scripts/subset-font.py   # interior/repair 페이지까지 포함해 서브셋
```
