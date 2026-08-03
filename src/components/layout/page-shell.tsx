import { Breadcrumb, type Crumb } from "@/components/commerce/breadcrumb";
import { cn } from "@/lib/utils/cn";

interface PageShellProps {
  title: string;
  intro?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  className?: string;
}

/** Inner-page frame — clears the fixed header and sets the editorial rhythm. */
export function PageShell({
  title,
  intro,
  crumbs,
  children,
  className,
}: PageShellProps) {
  return (
    <div className={cn("container-editorial pt-32 pb-20 md:pt-40", className)}>
      {crumbs?.length ? <Breadcrumb items={crumbs} className="mb-10" /> : null}

      <h1 className="heading-editorial text-base md:text-lg">{title}</h1>

      {intro ? (
        <p className="mt-6 max-w-2xl text-xs leading-[1.9] font-light text-ink-muted md:text-[0.8125rem]">
          {intro}
        </p>
      ) : null}

      {children ? <div className="mt-14">{children}</div> : null}
    </div>
  );
}
