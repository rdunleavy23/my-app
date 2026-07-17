import { Skeleton } from "@/components/ui/skeleton"

/** Mirrors the ApproachEnhanced layout: header + three flat warm panels. */
export function ApproachSkeleton() {
  return (
    <section className="py-24 lg:py-36 bg-background" aria-label="Loading approach content">
      <div className="mx-auto max-w-page px-6 lg:px-8">
        <div className="mb-14">
          <Skeleton className="h-4 w-28 mb-4" />
          <Skeleton className="h-10 w-2/3 max-w-md mb-5" />
          <Skeleton className="h-5 w-full max-w-lg" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-panel bg-tertiary p-7 lg:p-9">
              <Skeleton className="h-20 w-12 mb-4" />
              <Skeleton className="h-6 w-3/4 mb-4" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-5/6 mb-6" />
              <div className="space-y-2 pt-4 border-t border-primary/10">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
