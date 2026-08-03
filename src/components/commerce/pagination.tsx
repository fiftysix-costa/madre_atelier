import Link from "next/link";
import { cn } from "@/lib/utils/cn";

interface PaginationProps {
  page: number;
  totalPages: number;
  /** Receives a page number and returns the href for it. */
  buildHref: (page: number) => string;
  className?: string;
}

export function Pagination({
  page,
  totalPages,
  buildHref,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav aria-label="Paginação" className={className}>
      <ul className="flex items-center justify-center gap-1">
        {page > 1 ? (
          <li>
            <Link
              href={buildHref(page - 1)}
              rel="prev"
              className="label-editorial px-3 py-2 text-[0.625rem] text-ink-muted transition-colors hover:text-ink"
            >
              Anterior
            </Link>
          </li>
        ) : null}

        {pages.map((item) => (
          <li key={item}>
            <Link
              href={buildHref(item)}
              aria-current={item === page ? "page" : undefined}
              className={cn(
                "flex size-9 items-center justify-center text-xs font-light transition-colors",
                item === page
                  ? "bg-ink text-paper"
                  : "text-ink-muted hover:text-ink",
              )}
            >
              {item}
            </Link>
          </li>
        ))}

        {page < totalPages ? (
          <li>
            <Link
              href={buildHref(page + 1)}
              rel="next"
              className="label-editorial px-3 py-2 text-[0.625rem] text-ink-muted transition-colors hover:text-ink"
            >
              Próxima
            </Link>
          </li>
        ) : null}
      </ul>
    </nav>
  );
}
