"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { CloseIcon } from "./icons";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** `drawer` slides in from the right; `modal` is centred. */
  variant?: "drawer" | "modal";
  className?: string;
}

/**
 * Built on native <dialog>, which supplies the focus trap, Escape handling
 * and inertness of the rest of the page without a custom implementation.
 */
export function Dialog({
  open,
  onClose,
  title,
  children,
  variant = "drawer",
  className,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
  }, [open]);

  // Escape dismisses the element natively without going through React, which
  // would leave `open` stuck true and the dialog unable to reopen. `cancel`
  // covers Escape even where the `close` event is unreliable.
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const handleClose = () => onClose();
    node.addEventListener("close", handleClose);
    node.addEventListener("cancel", handleClose);
    return () => {
      node.removeEventListener("close", handleClose);
      node.removeEventListener("cancel", handleClose);
    };
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClick={(event) => {
        // Clicks land on the dialog itself only when they hit the backdrop.
        if (event.target === ref.current) onClose();
      }}
      className={cn(
        "backdrop:bg-ink/40 open:flex flex-col bg-paper text-ink",
        variant === "drawer"
          ? "m-0 ml-auto h-dvh max-h-none w-full max-w-[26rem] animate-[drawer-in_320ms_var(--ease-editorial)]"
          : "m-auto w-[min(32rem,calc(100vw-2rem))] animate-[modal-in_240ms_var(--ease-editorial)]",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-line px-6 py-5">
        <h2 className="label-editorial text-[0.6875rem]">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="p-1 text-ink-muted transition-colors hover:text-ink"
        >
          <CloseIcon className="size-4" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
    </dialog>
  );
}
