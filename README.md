# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의의 실습용 저장소입니다. Next.js 와 shadcn/ui 로 시작하는 작은 Todo 앱을 단계별로 발전시키며 Claude Code 사용법을 익힙니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

### 1. 사전 준비

| 도구                           | 버전                        | 확인 명령        |
| ------------------------------ | --------------------------- | ---------------- |
| [Git](https://git-scm.com/)    | 아무 버전                   | `git --version`  |
| [Node.js](https://nodejs.org/) | 20.9 이상 (Next.js 16 요구) | `node --version` |
| [bun](https://bun.sh/)         | 1.3 이상                    | `bun --version`  |

bun 이 없다면 설치합니다.

```bash
# macOS / Linux
curl -fsSL https://bun.sh/install | bash

# Windows (PowerShell)
powershell -c "irm bun.sh/install.ps1 | iex"
```

설치 후 터미널을 새로 열어야 `bun` 명령이 잡힙니다.

### 2. 저장소 받기

```bash
git clone https://github.com/yoonjonglee/todo-tutorial.git
cd todo-tutorial
```

### 3. 의존성 설치

```bash
bun install
```

`bun.lock` 에 고정된 버전으로 `node_modules` 가 만들어집니다. 환경 변수(`.env`)나 데이터베이스 설정은 필요 없습니다.

### 4. 개발 서버 실행

```bash
bun dev
```

터미널에 `Ready` 가 뜨면 브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다. Todo 화면이 보이면 설치가 끝난 것입니다. 서버는 `Ctrl + C` 로 멈춥니다.

3000 번 포트를 이미 다른 프로그램이 쓰고 있으면 Next.js 가 3001 등 빈 포트로 자동으로 옮겨 열고, 터미널의 `Local:` 줄에 실제 주소를 보여 줍니다. 단, 같은 폴더에서 `bun dev` 를 이미 실행 중이라면 `Another next dev server is already running.` 메시지와 함께 종료되니, 먼저 띄운 터미널을 확인하세요.

### 5. (선택) 설치 확인

코드가 정상인지 한 번에 확인하려면 다음을 실행합니다. 모두 오류 없이 끝나야 합니다.

```bash
bun run lint       # ESLint
bun run typecheck  # 타입 검사
bun run test       # 단위 테스트 (Vitest)
```

### 6. (선택) 프로덕션 빌드로 실행

```bash
bun run build
bun run start
```

`start` 도 기본 3000 번 포트를 쓰며, 개발 서버와 달리 포트가 비어 있지 않으면 자동으로 옮기지 않고 실패합니다. 이때는 `bun run start -p 3001` 처럼 포트를 직접 지정합니다.

### 자주 쓰는 스크립트

```bash
bun dev             # 개발 서버 실행
bun run build       # 프로덕션 빌드
bun run start       # 빌드 결과 실행
bun run lint        # ESLint
bun run typecheck   # tsc --noEmit
bun run test        # 테스트 1회 실행
bun run test:watch  # 테스트 감시 모드
bun run format      # Prettier 포맷팅
```

## 챕터별 시작 브랜치

각 레슨은 시작 시점의 코드 상태를 브랜치로 제공합니다. 레슨 본문에서 안내하는 브랜치로 전환한 뒤 따라가시면 됩니다.

```shell
git checkout ch02-03
```

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```

## Contributors

- 토이크레인 - Frontend Developer
