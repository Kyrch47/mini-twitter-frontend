import { ArrowLeft2, ArrowRight2 } from "iconsax-reactjs";

interface PaginationProps {
  currentPage: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
}

function getVisiblePages(currentPage: number, totalPages: number) {
  const windowSize = 5;
  let startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, startPage + windowSize - 1);

  if (endPage - startPage < windowSize - 1) {
    startPage = Math.max(1, endPage - windowSize + 1);
  }

  return Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index,
  );
}

function Pagination({
  currentPage,
  total,
  limit,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / Math.max(limit, 1)));

  if (totalPages <= 1) {
    return null;
  }

  const pages = getVisiblePages(currentPage, totalPages);

  return (
    <nav className="mt-8 flex items-center justify-center gap-2 mb-10">
      <button
        type="button"
        className="rounded-full min-w-10 aspect-square text-sm text-center text-secondary transition-colors hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <ArrowLeft2 size={20} className="m-auto"></ArrowLeft2>
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          className={`min-w-10 rounded-full aspect-square text-sm transition-colors cursor-pointer ${
            page === currentPage
              ? "border-primary bg-primary text-white"
              : "border-input-border text-secondary hover:bg-primary/10"
          }`}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        className="rounded-full min-w-10 text-sm aspect-square text-secondary transition-colors cursor-pointer hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-50"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <ArrowRight2 size={20} className="m-auto" />
      </button>
    </nav>
  );
}

export default Pagination;
