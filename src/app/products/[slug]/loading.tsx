export default function ProductDetailLoading() {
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

      <main className="flex-1 max-w-[1360px] mx-auto w-full px-4 sm:px-8 py-8 space-y-12 animate-pulse">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2">
          <div className="h-4 w-16 rounded bg-[#EDEDEA]" />
          <div className="h-4 w-2 rounded bg-[#F3F3F0]" />
          <div className="h-4 w-16 rounded bg-[#EDEDEA]" />
          <div className="h-4 w-2 rounded bg-[#F3F3F0]" />
          <div className="h-4 w-24 rounded bg-[#EDEDEA]" />
          <div className="h-4 w-2 rounded bg-[#F3F3F0]" />
          <div className="h-4 w-40 rounded bg-[#F3F3F0]" />
        </div>

        {/* 2-Column Product Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start bg-white p-6 sm:p-10 rounded-[14px] border border-[#E7E7E3]">
          {/* Left Column: Square Gallery Image + Thumbnails */}
          <div className="space-y-4">
            <div className="aspect-square w-full rounded-[12px] bg-[#F3F3F0]" />
            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="aspect-square rounded-[8px] bg-[#F3F3F0] border border-[#E7E7E3]"
                />
              ))}
            </div>
          </div>

          {/* Right Column: Title, Price, Pills, CTA Buttons */}
          <div className="space-y-6">
            {/* Category */}
            <div className="h-3.5 w-24 rounded bg-[#F3F3F0]" />

            {/* Product Title */}
            <div className="space-y-2.5">
              <div className="h-8 w-5/6 rounded bg-[#EDEDEA]" />
              <div className="h-8 w-3/5 rounded bg-[#EDEDEA]" />
            </div>

            {/* Price & Discount */}
            <div className="flex items-baseline gap-3">
              <div className="h-8 w-36 rounded bg-[#EDEDEA]" />
              <div className="h-5 w-24 rounded bg-[#F3F3F0]" />
              <div className="h-5 w-20 rounded-md bg-[#F3F3F0]" />
            </div>

            {/* Warranty & Stock Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="h-7 w-28 rounded-full bg-[#F3F3F0]" />
              <div className="h-7 w-36 rounded-full bg-[#F3F3F0]" />
              <div className="h-7 w-32 rounded-full bg-[#F3F3F0]" />
            </div>

            {/* Short Description */}
            <div className="space-y-2 pt-2">
              <div className="h-4 w-full rounded bg-[#F3F3F0]" />
              <div className="h-4 w-11/12 rounded bg-[#F3F3F0]" />
              <div className="h-4 w-3/4 rounded bg-[#F3F3F0]" />
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 border-t border-[#E7E7E3] space-y-3">
              <div className="h-12 w-full rounded-[10px] bg-[#EDEDEA]" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-11 rounded-[10px] bg-[#F3F3F0]" />
                <div className="h-11 rounded-[10px] bg-[#F3F3F0]" />
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs Skeleton */}
        <div className="bg-white p-6 sm:p-10 rounded-[14px] border border-[#E7E7E3] space-y-6">
          <div className="flex items-center gap-6 border-b border-[#E7E7E3] pb-4">
            <div className="h-5 w-32 rounded bg-[#EDEDEA]" />
            <div className="h-5 w-36 rounded bg-[#F3F3F0]" />
            <div className="h-5 w-28 rounded bg-[#F3F3F0]" />
          </div>
          <div className="space-y-3">
            <div className="h-4 w-full rounded bg-[#F3F3F0]" />
            <div className="h-4 w-5/6 rounded bg-[#F3F3F0]" />
            <div className="h-4 w-2/3 rounded bg-[#F3F3F0]" />
          </div>
        </div>
      </main>
    </div>
  );
}
