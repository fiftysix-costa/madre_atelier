import Link from "next/link";
import type { Paragraph, TextBlock } from "@/lib/content/types";
import { cn } from "@/lib/utils/cn";

function renderParagraph(paragraph: Paragraph, key: string) {
  return (
    <p
      key={key}
      className="text-xs leading-[1.9] font-light text-ink-muted md:text-[0.8125rem]"
    >
      {paragraph.map((run, index) =>
        typeof run === "string" ? (
          run
        ) : (
          <Link
            key={index}
            href={run.href}
            className="text-ink underline decoration-ink/30 underline-offset-2 transition-colors hover:decoration-ink"
          >
            {run.text}
          </Link>
        ),
      )}
    </p>
  );
}

interface TextSectionProps {
  block: TextBlock;
  /** Off when the section already sits inside a page container. */
  contained?: boolean;
  hideTitle?: boolean;
}

export function TextSection({
  block,
  contained = true,
  hideTitle = false,
}: TextSectionProps) {
  return (
    <section
      id={block.id}
      className={cn(contained ? "container-editorial py-16 md:py-24" : "py-2")}
    >
      <h2
        className={cn(
          "heading-editorial mb-8 text-sm md:text-base",
          hideTitle && "sr-only",
        )}
      >
        {block.title}
      </h2>
      <div className="flex flex-col gap-5">
        {block.paragraphs.map((paragraph, index) =>
          renderParagraph(paragraph, `${block.id}-${index}`),
        )}
      </div>
    </section>
  );
}
