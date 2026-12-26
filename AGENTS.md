# 게임 컬렉션 앱

무료 PC 게임 99종을 카드 그리드로 보여주고, 장르·플랫폼·등급 필터와 검색, 정렬, 상세 모달을 제공하는 Next.js 앱.

## 스택

- Next.js 15 (App Router, JavaScript) — 개발 서버는 `next dev`로 소스를 직접 서빙
- Prisma + PostgreSQL — `Games` 테이블(Prisma 모델 `Game`)이 Games 엔티티
- Tailwind CSS 3 — 다크 테마(#1a1a1a 배경, #2a2a2a 카드, #8b5cf6 포인트)

## 실행

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

- 앱: http://localhost:3000
- 첫 기동 시 `npm install` → `prisma generate` → `prisma db push` → 시드 순서로 자동 실행된다.
- `node_modules`와 `.next`는 named volume에 두고, `package.json` 해시가 바뀔 때만 의존성을 다시 설치한다.
- 저장소에는 lockfile을 두지 않는다(`--no-package-lock`). 직접 의존성은 `package.json`에 정확한 버전으로 고정돼 있다.
  컨테이너 안에서 lockfile을 생성하면 소스 트리에 추적되지 않는 파일이 생기므로 쓰지 않는다.

## 데이터

- `games.json`이 시드 원본이다(엔티티 필드: title, genre, vibe, price, platform, year, tier, tags, url, note, koreanSupport).
- 시드는 `title` 기준 upsert라 반복 실행해도 중복이 생기지 않는다. 데이터를 고친 뒤에는
  `docker compose -f docker-compose.base44.yml exec -T app node prisma/seed.mjs`로 다시 넣는다.
- `prisma/schema.prisma`를 바꾸면 `prisma db push`를 다시 실행해야 한다(재기동 시 자동).

## 화면 로직에서 알아둘 점

- 원본 `genre`/`vibe`/`tags` 표기가 제각각이라 필터 바의 9개 장르는 `lib/games.js`의
  `categoriesOf()`가 렌더링 시점에 계산한다. 카드에 보이는 장르 태그도 이 값이다.
- 플랫폼 필터의 "PC+모바일 크로스 플랫폼"은 `platform`/`tags`에 모바일(Android/iOS/모바일)이
  확인되는 경우만 해당한다(`isMobileCrossPlatform`). 콘솔 크로스플레이는 PC 전용으로 본다.
- 필터·검색·정렬은 모두 클라이언트 상태이고, 서버 컴포넌트는 전체 목록만 넘긴다.

## 미리보기(샌드박스) 관련

- `next.config.mjs`는 `BASE44_PREVIEW_MODE === '1'`일 때만 `allowedDevOrigins`에
  `3000-${BASE44_PUBLIC_HOST_SUFFIX}`를 추가한다. 값이 없거나 다르면 설정은 그대로다.
- 앱은 `0.0.0.0:3000`에 바인딩된다. 파일 감시는 `WATCHPACK_POLLING`/`CHOKIDAR_USEPOLLING`로
  bind mount에서도 동작한다.
- 상태 확인은 compose healthcheck가 `GET /`(DB 조회 포함)로 한다.
