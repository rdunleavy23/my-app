import { CheckCircle2 } from "lucide-react"
import { Panel } from "@/components/marketing/Panel"
import { SectionHeader } from "@/components/marketing/SectionHeader"

const APPROACH_ITEMS = [
  {
    key: "learn",
    number: 1,
    title: "We start by learning your business",
    body: "Before we recommend a thing, we listen: your numbers, your customers, your goals, the things keeping you up at night. Clients tell us we become students of their product. That's the standard.",
    highlights: [
      "Deep-dive into your actual data and market",
      "Understand your customers and what drives them",
      "Surface the real priorities, not just the urgent ones"
    ]
  },
  {
    key: "build",
    number: 2,
    title: "We build the strategy with you",
    body: "Together we decide where to focus, what to say, and what to stop doing. You'll understand every choice, because you helped make it.",
    highlights: [
      "Collaborative decisions, not handed-down directives",
      "Clear rationale behind every recommendation",
      "A plan that fits your reality, not a template"
    ]
  },
  {
    key: "run",
    number: 3,
    title: "We help you run it — and it's all yours",
    body: "The campaigns, the messaging, the systems that keep it moving. Documented in your voice, living in your tools, yours to keep.",
    highlights: [
      "Execution support that builds momentum",
      "Complete documentation and playbooks",
      "A partner you can call on when you need us"
    ]
  }
]

export default function ApproachEnhanced() {
  return (
    <section className="py-24 lg:py-36 bg-background" aria-labelledby="approach-heading">
      <div className="mx-auto max-w-page px-6 lg:px-8">
        <SectionHeader
          eyebrow="How it works"
          title="What working together looks like"
          titleId="approach-heading"
          subhead={
            <>No packages, no off-the-shelf playbook. A partnership shaped around your business.</>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {APPROACH_ITEMS.map((item) => (
            <Panel key={item.key} tone="warm" className="h-full p-7 lg:p-9 flex flex-col">
              <span
                className="font-serif text-[5rem] lg:text-[6rem] leading-none text-primary/[0.13] select-none -mb-3"
                aria-hidden="true"
              >
                {item.number}
              </span>

              <h3 className="text-title font-semibold mb-3 text-primary">
                {item.title}
              </h3>

              <p className="text-primary mb-6 leading-relaxed flex-grow">
                {item.body}
              </p>

              <div className="space-y-2 mt-auto pt-4 border-t border-primary/10">
                {item.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm text-primary">{highlight}</span>
                  </div>
                ))}
              </div>
            </Panel>
          ))}
        </div>
      </div>
    </section>
  )
}
