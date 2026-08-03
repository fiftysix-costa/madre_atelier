"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { subscribeAction, type NewsletterState } from "@/app/actions/newsletter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Enviando…" : "Cadastrar"}
    </Button>
  );
}

interface NewsletterFormProps {
  className?: string;
}

export function NewsletterForm({ className }: NewsletterFormProps) {
  const [state, action] = useActionState<NewsletterState, FormData>(
    subscribeAction,
    null,
  );

  return (
    <form
      action={action}
      className={cn(
        "flex flex-col justify-center gap-6 border border-line p-8 md:p-10",
        className,
      )}
    >
      <div>
        <h2 className="heading-editorial text-sm">Receba nossas novidades</h2>
        <p className="mt-3 text-xs leading-relaxed font-light text-ink-muted">
          Lançamentos, bastidores do ateliê e acesso antecipado às coleções.
        </p>
      </div>

      <Input
        label="E-mail"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="seu@email.com"
        error={state && !state.ok ? state.message : null}
      />

      <SubmitButton />

      <p aria-live="polite" className="min-h-4 text-xs font-light text-ink-muted">
        {state?.ok ? state.message : ""}
      </p>
    </form>
  );
}
