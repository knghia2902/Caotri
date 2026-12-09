import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CatalogPaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  searchParams: Record<string, string | undefined>;
}

function buildPageHref(
  basePath: string,
  searchParams: Record<string, string | undefined>,
  targetPage: number
): string {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (key === "page" || !value) continue;
    qs.set(key, value);
  }
  if (targetPage > 1) {
    qs.set("page", String(targetPage));
  }
  const query = qs.toString();
  return query ? `${basePath}?${query}` : basePath;
}

function getPageNumbers(currentPage: number, totalPages: number): (number | "ellipsis")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | "ellipsis")[] = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) {
    pages.push("ellipsis");
  }
  for (let p = start; p <= end; p++) {
    pages.push(p);
  }
  if (end < totalPages - 1) {
    pages.push("ellipsis");
  }
  pages.push(totalPages);

  return pages;
}

export function CatalogPagination({
  currentPage,
  totalPages,
  basePath,
  searchParams,
}: CatalogPaginationProps) {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);
  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <nav
      aria-label="Phân trang sản phẩm"
      className="flex items-center justify-center gap-1.5 pt-10"
    >
      {hasPrev ? (
        <Link
          href={buildPageHref(basePath, searchParams, currentPage - 1)}
          className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-[#E7E7E3] bg-white text-sm font-medium text-[#111] hover:border-[#111] transition-colors"
          aria-label="Trang trước"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Trước</span>
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-[#E7E7E3] bg-white text-sm font-medium text-[#A3A39D] opacity-50 cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Trước</span>
        </span>
      )}

      {pages.map((item, idx) =>
        item === "ellipsis" ? (
          <span
            key={`ellipsis-${idx}`}
            className="inline-flex items-center justify-center w-9 h-9 text-sm text-[#74746E]"
          >
            ...
          </span>
        ) : item === currentPage ? (
          <span
            key={item}
            aria-current="page"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#111] bg-[#111] text-white text-sm font-semibold"
          >
            {item}
          </span>
        ) : (
          <Link
            key={item}
            href={buildPageHref(basePath, searchParams, item)}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E7E7E3] bg-white text-sm font-medium text-[#111] hover:border-[#111] transition-colors"
          >
            {item}
          </Link>
        )
      )}

      {hasNext ? (
        <Link
          href={buildPageHref(basePath, searchParams, currentPage + 1)}
          className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-[#E7E7E3] bg-white text-sm font-medium text-[#111] hover:border-[#111] transition-colors"
          aria-label="Trang sau"
        >
          <span className="hidden sm:inline">Sau</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-[#E7E7E3] bg-white text-sm font-medium text-[#A3A39D] opacity-50 cursor-not-allowed"
        >
          <span className="hidden sm:inline">Sau</span>
          <ChevronRight className="w-4 h-4" />
        </span>
      )}
    </nav>
  );
}
