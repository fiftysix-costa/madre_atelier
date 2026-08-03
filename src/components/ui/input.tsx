import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils/cn";

interface InputProps extends ComponentPropsWithoutRef<"input"> {
  label: string;
  /** Renders the label for screen readers only — used in compact forms. */
  hideLabel?: boolean;
  error?: string | null;
}

export function Input({
  label,
  hideLabel = false,
  error,
  id,
  className,
  ...props
}: InputProps) {
  const inputId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");
  const errorId = `${inputId}-error`;

  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        className={cn(
          "label-editorial block text-[0.625rem] text-ink-muted",
          hideLabel ? "sr-only" : "mb-2",
        )}
      >
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "w-full border-b border-ink/20 bg-transparent py-2.5 text-sm font-light",
          "placeholder:text-ink-subtle focus:border-ink focus:outline-none",
          error && "border-red-700",
          className,
        )}
        {...props}
      />
      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-xs text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
