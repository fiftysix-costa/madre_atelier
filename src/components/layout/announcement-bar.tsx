import { cn } from "@/lib/utils/cn";

interface AnnouncementBarProps {
  items: string[];
  className?: string;
}

export function AnnouncementBar({ items, className }: AnnouncementBarProps) {
  if (items.length === 0) return null;

  return (
    <aside className={cn("bg-ink text-paper", className)}>
      <ul className="mx-auto flex max-w-(--container-editorial) flex-col items-center gap-1 px-6 py-3 sm:flex-row sm:justify-around sm:gap-0">
        {items.map((item) => (
          <li
            key={item}
            className="label-editorial text-[0.5625rem] text-paper/90"
          >
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}
