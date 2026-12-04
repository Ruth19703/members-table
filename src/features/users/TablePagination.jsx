
function TablePagination({ page, totalPages, onPageChange }) {
  const getPageNumbers = () => {
    const pages = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }

      return pages;
    }

    if (page <= 3) {
      return [1, 2, 3, "...", totalPages];
    }

    if (page >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [1, "...", page, "...", totalPages];
  };

  if (totalPages <= 1) {
    return null;
  }

  const buttonBase =
    "min-h-10 rounded-xl border px-3 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6246] disabled:cursor-not-allowed disabled:opacity-40";

  const navigationButton =
    `${buttonBase} border-[#E4D7C9] bg-[#FFFCF8] text-[#493326] hover:bg-[#F3E9DC]`;

  return (
    <nav
      aria-label="Members table pagination"
      className="mt-7 flex flex-wrap items-center justify-center gap-2"
    >
      {/* Previous button */}
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className={`${navigationButton} px-4`}
      >
        <span aria-hidden="true" className="mr-1">←</span>
        Previous
      </button>

      {/* Page numbers */}
      {getPageNumbers().map((pageNumber, index) =>
        pageNumber === "..." ? (
          <span
            key={`ellipsis-${index}`}
            className="px-2 text-[#A8998A]"
            aria-hidden="true"
          >
            ...
          </span>
        ) : (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onPageChange(pageNumber)}
            aria-label={`Go to page ${pageNumber}`}
            aria-current={page === pageNumber ? "page" : undefined}
            className={`${buttonBase} min-w-10 ${
              page === pageNumber
                ? "border-[#493326] bg-[#493326] text-white shadow-sm"
                : "border-[#E4D7C9] bg-[#FFFCF8] text-[#493326] hover:bg-[#F3E9DC]"
            }`}
          >
            {pageNumber}
          </button>
        )
      )}

      {/* Next button */}
      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className={`${navigationButton} px-4`}
      >
        Next
        <span aria-hidden="true" className="ml-1">→</span>
      </button>
    </nav>
  );
}

export default TablePagination;
