import type { Metadata } from "next"
import Link from "next/link"

import { CATEGORIES, PRIORITIES, SORT_OPTIONS, TODO_FILTERS } from "@/lib/types"
import { cn } from "@/lib/utils"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata: Metadata = {
  title: "사용법 · todo",
  description: "Todo 앱에서 할 일을 추가하고 관리하는 방법을 안내합니다.",
}

const badgeClass =
  "rounded-full border px-2 py-0.5 text-[0.625rem] leading-none font-medium"

function joinLabels(items: { label: string }[]) {
  return items.map((item) => `‘${item.label}’`).join(", ")
}

interface Section {
  title: string
  description: string
  steps: React.ReactNode[]
}

const sections: Section[] = [
  {
    title: "1. 할 일 추가하기",
    description: "맨 위 ‘할 일 추가’ 카드에서 새 할 일을 만듭니다.",
    steps: [
      "입력칸에 할 일을 적고 Enter를 누르거나 ‘추가’ 버튼을 누릅니다.",
      "필요하면 마감일을 고릅니다. 마감일은 목록에 날짜로 표시됩니다.",
      <>
        우선순위를 고릅니다. 고르지 않으면 ‘보통’이 됩니다.{" "}
        <span className="inline-flex flex-wrap gap-1 align-middle">
          {PRIORITIES.map((item) => (
            <span key={item.value} className={cn(badgeClass, item.badgeClass)}>
              {item.label}
            </span>
          ))}
        </span>
      </>,
      <>
        카테고리를 고릅니다. ‘없음’으로 두어도 됩니다.{" "}
        <span className="inline-flex flex-wrap gap-1 align-middle">
          {CATEGORIES.map((item) => (
            <span key={item.value} className={cn(badgeClass, item.badgeClass)}>
              {item.label}
            </span>
          ))}
        </span>
      </>,
      "내용이 비어 있으면 추가되지 않습니다.",
    ],
  },
  {
    title: "2. 할 일 관리하기",
    description: "목록의 각 항목에서 바로 상태를 바꿀 수 있습니다.",
    steps: [
      "왼쪽 체크박스를 누르면 완료로 표시되고, 다시 누르면 완료가 취소됩니다.",
      "할 일 내용을 더블클릭하면 수정할 수 있습니다. Enter로 저장하고, Esc로 취소합니다.",
      "오른쪽 × 버튼을 누르면 할 일이 삭제됩니다. 삭제는 되돌릴 수 없습니다.",
    ],
  },
  {
    title: "3. 찾고 정리하기",
    description: "할 일이 많아지면 검색, 필터, 정렬로 원하는 항목만 봅니다.",
    steps: [
      "검색칸에 글자를 입력하면 제목에 그 글자가 들어간 할 일만 보입니다. 대소문자는 구분하지 않습니다.",
      `상태 필터: ${joinLabels(TODO_FILTERS)} 중에서 고릅니다.`,
      `정렬: ${joinLabels(SORT_OPTIONS)} 중에서 고릅니다. 마감일순에서는 마감일이 없는 할 일이 맨 뒤로 갑니다.`,
      "카테고리 필터로 특정 카테고리의 할 일만 볼 수 있습니다.",
    ],
  },
  {
    title: "4. 알아두면 좋은 점",
    description: "앱을 더 편하게 쓰는 방법입니다.",
    steps: [
      <>
        입력칸 밖에서 <kbd className="font-mono">d</kbd> 키를 누르면 다크
        모드와 라이트 모드가 바뀝니다.
      </>,
      "할 일은 이 브라우저에 저장됩니다. 새로고침해도 남아 있지만, 다른 브라우저나 기기에서는 보이지 않습니다.",
      "검색어, 필터, 정렬은 저장되지 않으며 새로고침하면 처음 상태로 돌아갑니다.",
    ],
  },
]

export default function GuidePage() {
  return (
    <div className="flex min-h-svh justify-center p-6">
      <main className="flex w-full max-w-md min-w-0 flex-col gap-6">
        <div className="flex flex-col gap-1">
          <Link
            href="/"
            className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            ← 할 일 목록으로
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
          <p className="text-sm text-muted-foreground">
            Todo 앱의 기능을 순서대로 안내합니다.
          </p>
        </div>

        {sections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle>
                <h2>{section.title}</h2>
              </CardTitle>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex list-disc flex-col gap-2 pl-4">
                {section.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </main>
    </div>
  )
}
