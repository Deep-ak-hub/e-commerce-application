import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  return (
    <div className="flex items-center justify-between border-t border-border-light bg-bg-primary px-3 py-3 sm:px-5 sm:py-4">
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="inline-flex items-center gap-1.5 rounded-lg border border-border-default bg-bg-primary px-3 py-1.5 text-xs font-semibold text-text-primary shadow-sm transition hover:bg-bg-tertiary disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 sm:px-4 sm:py-2 sm:text-sm"
      >
        <ChevronLeftIcon className="size-4" aria-hidden />
        Previous
      </button>

      <div className="flex items-center gap-1">
        {/* Numbered page buttons — generated from totalPages, not passed in as an array */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? "page" : undefined}
            className={`
              inline-flex size-8 items-center justify-center rounded-lg text-xs font-semibold transition
              focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400
              ${
                page === currentPage
                  ? "bg-primary-600 text-white shadow-sm"
                  : "border border-border-default bg-bg-primary text-text-secondary hover:bg-bg-tertiary"
              }
            `}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="inline-flex items-center gap-1.5 rounded-lg border border-border-default bg-bg-primary px-3 py-1.5 text-xs font-semibold text-text-primary shadow-sm transition hover:bg-bg-tertiary disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 sm:px-4 sm:py-2 sm:text-sm"
      >
        Next
        <ChevronRightIcon className="size-4" aria-hidden />
      </button>
    </div>
  );
}