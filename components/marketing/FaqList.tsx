import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

interface FaqListItem {
  question: string
  answer: React.ReactNode
}

interface FaqListProps {
  items: FaqListItem[]
  className?: string
}

export function FaqList({ items, className }: FaqListProps) {
  return (
    <div className={cn("border-y border-primary/10", className)}>
      {items.map((item, index) => (
        <details
          key={index}
          className={cn(
            "faq-row group",
            index > 0 && "border-t border-primary/10"
          )}
        >
          <summary className="flex items-center justify-between gap-6 py-6 text-left list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm">
            <h3 className="text-lg font-semibold text-foreground">
              {item.question}
            </h3>
            <ChevronDown
              className="faq-chevron h-5 w-5 shrink-0 text-primary"
              aria-hidden="true"
            />
          </summary>
          <div className="pb-7 pr-11 text-body-lg text-muted-foreground [&>*]:max-w-[65ch]">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  )
}
