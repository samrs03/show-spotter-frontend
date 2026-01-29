interface PaginationProps {
  currentPage: number;
  onPrevious: () => void;
  onNext: () => void;
  isPreviousDisabled: boolean;
  isNextDisabled: boolean;
}

export const Pagination = ({
  currentPage,
  onPrevious,
  onNext,
  isPreviousDisabled,
  isNextDisabled,
}: PaginationProps) => {
  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-4 mt-8"
    >
      <button
        onClick={onPrevious}
        disabled={isPreviousDisabled}
        aria-label="Go to previous page"
        className="px-4 py-2 rounded surface border border-gray-300 dark:border-gray-600 hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        ← Previous
      </button>

      <span className="text-sm text-secondary">Page {currentPage}</span>

      <button
        onClick={onNext}
        disabled={isNextDisabled}
        aria-label="Go to next page"
        className="px-4 py-2 rounded surface border border-gray-300 dark:border-gray-600 hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Next →
      </button>
    </nav>
  );
};
