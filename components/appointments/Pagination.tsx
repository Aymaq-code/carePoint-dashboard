"use client";

import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

type PaginationProps = {
  total: number;
  page: number;
  pageCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

export default function Pagination({
  total,
  page,
  pageCount,
  pageSize,
  onPageChange,
}: PaginationProps) {
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  return (
    <footer className="appointmentsTable__footer">
      <p>
        Showing {start}–{end} of {total} appointments
      </p>

      <nav
        className="appointmentsTable__pagination"
        aria-label="Appointment pages">
        <button
          type="button"
          aria-label="First page"
          disabled={page === 1}
          onClick={() => onPageChange(1)}>
          <ChevronsLeft />
        </button>

        <button
          type="button"
          aria-label="Previous page"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}>
          <ChevronLeft />
        </button>

        {Array.from({ length: pageCount }, (_, index) => index + 1).map(
          (number) => (
            <button
              key={number}
              type="button"
              aria-current={number === page ? "page" : undefined}
              onClick={() => onPageChange(number)}>
              {number}
            </button>
          ),
        )}

        <button
          type="button"
          aria-label="Next page"
          disabled={page === pageCount}
          onClick={() => onPageChange(page + 1)}>
          <ChevronRight />
        </button>

        <button
          type="button"
          aria-label="Last page"
          disabled={page === pageCount}
          onClick={() => onPageChange(pageCount)}>
          <ChevronsRight />
        </button>
      </nav>
    </footer>
  );
}
