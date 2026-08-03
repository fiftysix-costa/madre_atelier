import { ButtonLink } from "@/components/ui/button";

interface PendingSectionProps {
  /** What will occupy this route once the platform is connected. */
  summary: string;
}

/**
 * Explicit placeholder for routes whose data comes from the commerce platform.
 * The route, metadata and layout are real; only the integration is pending.
 */
export function PendingSection({ summary }: PendingSectionProps) {
  return (
    <div className="border border-line px-8 py-14 text-center">
      <p className="label-editorial text-[0.625rem] text-ink-subtle">
        Etapa seguinte
      </p>
      <p className="mx-auto mt-5 max-w-md text-xs leading-[1.9] font-light text-ink-muted">
        {summary}
      </p>
      <ButtonLink href="/" variant="outline" className="mt-9">
        Voltar ao início
      </ButtonLink>
    </div>
  );
}
