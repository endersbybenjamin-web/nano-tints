function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`bg-white/[0.06] rounded animate-pulse ${className}`} />;
}

function SectionLabel() {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="h-px flex-1 bg-white/8" />
      <Skeleton className="h-2.5 w-32" />
      <div className="h-px flex-1 bg-white/8" />
    </div>
  );
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-[#0f0f0f] border border-white/[0.07] rounded-xl p-5 ${className}`}>
      {children}
    </div>
  );
}

function IndexRowSkeleton() {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-white/[0.05] last:border-0">
      <div className="w-36 space-y-1.5">
        <Skeleton className="h-2 w-12" />
        <Skeleton className="h-3 w-28" />
      </div>
      <div className="flex-1 flex justify-end">
        <Skeleton className="h-4 w-20" />
      </div>
      <div className="space-y-1 text-right">
        <Skeleton className="h-3 w-14" />
        <Skeleton className="h-2.5 w-10 ml-auto" />
      </div>
      <Skeleton className="w-20 h-[30px] flex-shrink-0" />
    </div>
  );
}

export default function ReportLoading() {
  return (
    <div className="min-h-screen bg-[#080808] text-zinc-100">
      {/* Header skeleton */}
      <div className="border-b border-white/8 bg-[#0b0b0b]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <Skeleton className="h-2.5 w-48" />
              <Skeleton className="h-8 w-72" />
              <Skeleton className="h-3 w-56" />
            </div>
            <div className="space-y-2 items-end flex flex-col">
              <Skeleton className="h-2.5 w-24" />
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-2.5 w-28" />
            </div>
          </div>
          <div className="flex flex-wrap gap-6 mt-4 pt-4 border-t border-white/[0.06]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-24" />
            ))}
          </div>
        </div>
      </div>

      {/* Body skeleton */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Indices + Commodities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <SectionLabel />
            {Array.from({ length: 5 }).map((_, i) => <IndexRowSkeleton key={i} />)}
          </Card>
          <Card>
            <SectionLabel />
            {Array.from({ length: 4 }).map((_, i) => <IndexRowSkeleton key={i} />)}
          </Card>
        </div>

        {/* Movers */}
        <Card>
          <SectionLabel />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Array.from({ length: 2 }).map((_, col) => (
              <div key={col} className="space-y-3">
                <Skeleton className="h-2.5 w-24" />
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="flex gap-3 py-1">
                    <Skeleton className="h-3 w-4" />
                    <div className="flex-1 space-y-1">
                      <Skeleton className="h-2.5 w-16" />
                      <Skeleton className="h-3 w-28" />
                    </div>
                    <Skeleton className="h-3 w-14" />
                    <Skeleton className="h-3 w-12" />
                    <Skeleton className="h-3 w-10" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Card>

        {/* Focus stock */}
        <Card>
          <SectionLabel />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="space-y-2">
                <Skeleton className="h-10 w-36" />
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-3 w-24" />
              </div>
              <Skeleton className="h-48 w-full rounded-xl" />
            </div>
            <div className="space-y-2">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="flex justify-between py-1.5 border-b border-white/[0.04]">
                  <Skeleton className="h-3 w-28" />
                  <Skeleton className="h-3 w-16" />
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* News */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {Array.from({ length: 2 }).map((_, col) => (
            <Card key={col}>
              <SectionLabel />
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex gap-3 py-2.5 border-b border-white/[0.05] last:border-0">
                  <div className="w-1 h-1 rounded-full bg-blue-400/30 mt-2 flex-shrink-0" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-2.5 w-3/4" />
                    <Skeleton className="h-2.5 w-24" />
                  </div>
                </div>
              ))}
            </Card>
          ))}
        </div>

        {/* Verification */}
        <div className="bg-[#090909] border border-white/[0.05] rounded-xl p-5">
          <SectionLabel />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Skeleton className="h-3 w-40" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-3/4" />
            </div>
            <div className="space-y-2">
              {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-3 w-full" />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
