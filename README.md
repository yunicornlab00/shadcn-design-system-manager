# shadcn Design System Manager

shadcn/ui 기반의 디자인 시스템을 관리하고 문서화하는 올인원 도구입니다. Storybook과 Ladle을 통한 컴포넌트 문서화, 디자인 토큰 편집기, 그리고 Figma 플러그인을 통한 디자인-개발 싱크를 지원합니다.

## Features

- **48개 UI 컴포넌트** — shadcn/ui + Radix UI 기반의 접근성 높은 컴포넌트 라이브러리
- **Storybook & Ladle** — 두 가지 문서화 뷰어를 통한 컴포넌트 탐색 및 테스트
- **디자인 토큰 편집기** — Storybook 내에서 Light/Dark 테마 토큰을 실시간으로 편집
- **Figma 플러그인** — 디자인 토큰을 Figma Variables로 동기화하고 기본 컴포넌트 킷 생성
- **다크 모드** — CSS 변수 기반의 Light/Dark 테마 시스템

## Tech Stack

| Category | Stack |
|---|---|
| Framework | React 19, TypeScript, Vite 7 |
| UI | shadcn/ui, Radix UI, Tailwind CSS 3 |
| Docs | Storybook 10, Ladle 5 |
| Testing | Vitest, Playwright |
| Design | Figma Plugin, CSS Custom Properties |

## Getting Started

```bash
# 의존성 설치
npm install

# Storybook 실행 (http://localhost:6006)
npm run storybook

# Ladle 실행
npm run ladle

# Vite 개발 서버 실행
npm run dev
```

## Scripts

```bash
npm run dev              # Vite 개발 서버
npm run build            # 프로덕션 빌드
npm run storybook        # Storybook 개발 서버 (포트 6006)
npm run ladle            # Ladle 개발 서버
npm run build:showcases  # Storybook + Ladle 통합 빌드 → site/
npm run lint             # ESLint 실행
```

## Project Structure

```
├── src/
│   ├── components/ui/    # 48개 shadcn/ui 컴포넌트
│   ├── stories/          # 45개 Storybook 스토리
│   ├── hooks/            # 커스텀 훅 (use-mobile, use-toast)
│   ├── lib/              # 유틸리티 (cn 함수)
│   └── index.css         # 디자인 토큰 (CSS Custom Properties)
├── figma-plugin/         # Figma 디자인 토큰 싱크 플러그인
├── scripts/              # 빌드 스크립트
├── site/                 # 통합 문서 빌드 결과물
└── .storybook/           # Storybook 설정
```

## Components

Accordion, Alert, AlertDialog, AspectRatio, Avatar, Badge, Breadcrumb, Button, Calendar, Card, Carousel, Checkbox, Collapsible, Command, ContextMenu, Dialog, Drawer, DropdownMenu, Form, HoverCard, Input, InputGroup, InputOTP, Label, Menubar, NavigationMenu, Pagination, Popover, Progress, RadioGroup, Resizable, ScrollArea, Select, Separator, Sheet, Sidebar, Skeleton, Slider, Sonner, Switch, Table, Tabs, Textarea, Toast, Toggle, ToggleGroup, Tooltip

## Design Token System

CSS Custom Properties 기반의 디자인 토큰 시스템을 사용합니다.

- **Storybook 내 토큰 편집기**에서 색상, 테두리 반경 등의 토큰을 실시간 편집
- JSON/CSS 형식으로 토큰 Import/Export 가능
- Figma 플러그인을 통해 토큰을 Figma Variables로 동기화

## Figma Plugin

`figma-plugin/` 디렉토리에 포함된 Figma 플러그인을 통해:

1. Storybook에서 편집한 디자인 토큰을 Figma로 가져오기
2. JSON/CSS 토큰 파일 직접 업로드
3. Figma Variables 자동 생성
4. 기본 shadcn 컴포넌트 킷 (Button, Badge, Input, Card) 생성

## Deployment

Vercel에 배포할 수 있습니다. `build:showcases` 스크립트로 Storybook과 Ladle을 `site/` 디렉토리에 통합 빌드합니다.

```bash
npm run build:showcases
```

## License

Private
