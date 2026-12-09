export default function CategoryLoading() {
  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#111] flex flex-col">
      {/* Header Bar Placeholder */}
      <header className="h-16 bg-white border-b border-[#E7E7E3] animate-pulse">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-full flex items-center justify-between gap-4">
          <div className="h-7 w-36 rounded bg-[#EDEDEA]" />
          <div className="hidden md:flex items-center gap-6">
            <div className="h-4 w-16 rounded bg-[#F3F3F0]" />
            <div className="h-4 w-20 rounded bg-[#F3F3F0]" />
            <div className="h-4 w-16 rounded bg-[#F3F3F0]" />
            <div className="h-4 w-20 rounded bg-[#F3F3F0]" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-9 w-40 hidden sm:block rounded-[8px] bg-[#F3F3F0]" />
            <div className="h-9 w-9 rounded-[8px] bg-[#EDEDEA]" />
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-8 py-8 md:py-10 space-y-8 animate-pulse">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2">
          <div className="h-4 w-16 rounded bg-[#EDEDEA]" />
          <div className="h-4 w-2 rounded bg-[#F3F3F0]" />
          <div className="h-4 w-16 rounded bg-[#EDEDEA]" />
          <div className="h-4 w-2 rounded bg-[#F3F3F0]" />
          <div className="h-4 w-28 rounded bg-[#EDEDEA]" />
        </div>

        {/* Category Banner / Sub-Nav Placeholder */}
        <div className="rounded-[12px] border border-[#E7E7E3] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="h-5 w-44 rounded bg-[#EDEDEA]" />
            <div className="h-4 w-24 rounded bg-[#F3F3F0]" />
          </div>
          <div className="flex flex-wrap gap-2.5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-9 w-28 rounded-[8px] bg-[#F7F7F5] border border-[#E7E7E3]"
              />
            ))}
          </div>
        </div>

        {/* Category Header & Sort */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E7E7E3]">
          <div className="flex items-center gap-3">
            <div className="h-8 w-48 rounded bg-[#EDEDEA]" />
            <div className="h-6 w-24 rounded-full bg-[#F3F3F0]" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-4 w-16 rounded bg-[#F3F3F0]" />
            <div className="h-10 w-44 rounded-[8px] bg-white border border-[#E7E7E3]" />
          </div>
        </div>

        {/* 2-Column Layout */}
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left Column: Filter Sidebar Skeleton */}
          <aside className="w-full lg:w-[240px] shrink-0">
            <div className="rounded-[10px] border border-[#E7E7E3] bg-white p-5 space-y-6">
              <div className="space-y-3">
                <div className="h-4 w-24 rounded bg-[#EDEDEA]" />
                <div className="space-y-2">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <div key={idx} className="h-8 w-full rounded-[6px] bg-[#F7F7F5]" />
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E7E7E3] space-y-3">
                <div className="h-4 w-28 rounded bg-[#EDEDEA]" />
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-9 rounded-[6px] bg-[#F7F7F5]" />
                  <div className="h-9 rounded-[6px] bg-[#F7F7F5]" />
                </div>
              </div>

              <div className="pt-4 border-t border-[#E7E7E3] flex items-center justify-between">
                <div className="h-4 w-28 rounded bg-[#EDEDEA]" />
                <div className="h-5 w-9 rounded-full bg-[#F3F3F0]" />
              </div>
            </div>
          </aside>

          {/* Right Column: Product Card Grid Skeletons */}
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="rounded-[12px] border border-[#E7E7E3] bg-white overflow-hidden flex flex-col"
                >
                  <div className="aspect-square w-full bg-[#F3F3F0]" />
                  <div className="p-4 space-y-3">
                    <div className="h-3 w-16 rounded bg-[#F3F3F0]" />
                    <div className="space-y-1.5">
                      <div className="h-4 w-full rounded bg-[#EDEDEA]" />
                      <div className="h-4 w-2/3 rounded bg-[#EDEDEA]" />
                    </div>
                    <div className="pt-1 flex items-center justify-between">
                      <div className="h-5 w-24 rounded bg-[#EDEDEA]" />
                      <div className="h-4 w-12 rounded bg-[#F3F3F0]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
