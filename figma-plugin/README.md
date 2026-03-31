# Figma Plugin: Shadcn Design System Manager

이 플러그인은 다음을 지원합니다.

- JSON/CSS 토큰을 Figma Variables로 반영
- shadcn 기반 기본 컴포넌트 생성
  - Button
  - Badge
  - Input
  - Card

## 1) Figma에서 플러그인 로드

1. Figma Desktop 실행
2. `Plugins > Development > Import plugin from manifest...`
3. 아래 파일 선택
   - `/Users/reviewshare/Desktop/shadcn-storybook/figma-plugin/manifest.json`

## 2) 사용 방법

1. 플러그인 실행
2. Storybook `Design System/Tokens > Editor`에서 `Figma Sync URL 복사`
3. 플러그인 `Storybook Sync URL`에 붙여넣고 `Sync URL 반영` 클릭
4. (대안) `Tokens Import`에서 JSON 또는 CSS 파일을 업로드하거나 직접 붙여넣기
5. `Variables 반영` 클릭
   - `Shadcn Design Tokens` 컬렉션에 로컬 Variables 생성/업데이트
6. `Component Kit 생성`에서 필요한 항목 체크 후 `컴포넌트 생성` 클릭
   - 현재 페이지에 컴포넌트 노드 생성

## 3) 토큰 포맷 예시

JSON:

```json
{
  "tokens": {
    "--primary": "222.2 47.4% 11.2%",
    "--primary-foreground": "210 40% 98%",
    "--radius": "0.5rem"
  }
}
```

CSS:

```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  --radius: 0.5rem;
}
```

## 4) 참고

- 현재 버전은 MVP이며 생성 컴포넌트는 현재 파일의 로컬 컴포넌트입니다.
- 팀 라이브러리로 배포하려면 Figma Library publish 워크플로우와 함께 사용하는 것을 권장합니다.
