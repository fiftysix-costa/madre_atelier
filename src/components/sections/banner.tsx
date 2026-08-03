import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { ChevronDownIcon } from "@/components/ui/icons";
import type { BannerBlock } from "@/lib/content/types";
import { cn } from "@/lib/utils/cn";

const heights: Record<BannerBlock["height"], string> = {
  full: "h-dvh min-h-[34rem]",
  tall: "h-[62vh] min-h-[22rem] md:h-[72vh]",
  medium: "h-[46vh] min-h-[18rem] md:h-[54vh]",
};

const tones = {
  light: {
    text: "text-paper",
    eyebrow: "text-paper/85",
    supporting: "text-paper/90",
    button:
      "border border-paper/45 text-paper hover:bg-paper hover:text-ink hover:border-paper",
  },
  dark: {
    text: "text-ink",
    eyebrow: "text-ink-muted",
    supporting: "text-ink-muted",
    button: "border border-ink/30 text-ink hover:bg-ink hover:text-paper",
  },
} as const;

interface BannerProps {
  block: BannerBlock;
  /** Only the leading banner of a page should carry the h1. */
  headingLevel?: 1 | 2;
}

/**
 * Full-bleed editorial banner at a fixed, viewport-relative height.
 * The crop is anchored to the top of the frame so the model stays in view —
 * only the bottom of the photograph is trimmed.
 */
export function Banner({ block, headingLevel = 2 }: BannerProps) {
  const { image, mobileImage, overlay, height, priority, scrollHint } = block;
  const tone = tones[overlay?.tone ?? "light"];
  const Heading = headingLevel === 1 ? "h1" : "h2";
  // With an art-directed pair, each source is only painted on one side of the
  // breakpoint — telling the browser so avoids downloading both.
  const desktopSizes = mobileImage ? "(min-width: 768px) 100vw, 0px" : "100vw";

  return (
    <section className={cn("relative w-full overflow-hidden", heights[height])}>
      <Image
        src={image.url}
        alt={image.alt}
        fill
        priority={priority}
        sizes={desktopSizes}
        className={cn(
          "object-cover object-top",
          mobileImage && "hidden md:block",
        )}
      />
      {mobileImage ? (
        <Image
          src={mobileImage.url}
          alt={mobileImage.alt}
          fill
          priority={priority}
          sizes="(min-width: 768px) 0px, 100vw"
          className="object-cover object-top md:hidden"
        />
      ) : null}

      {overlay ? (
        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-end pb-16 md:pb-20",
            overlay.align === "center" &&
              "items-center justify-center pb-0 text-center",
          )}
        >
          <div
            className={cn(
              "container-editorial flex flex-col gap-5",
              overlay.align === "center" && "items-center",
            )}
          >
            {overlay.eyebrow ? (
              <p className={cn("label-editorial text-[0.625rem]", tone.eyebrow)}>
                {overlay.eyebrow}
              </p>
            ) : null}

            <Heading
              className={cn(
                "max-w-2xl text-3xl leading-[1.12] font-light tracking-[-0.01em] text-balance md:text-5xl",
                tone.text,
              )}
            >
              {overlay.headline}
            </Heading>

            {overlay.supporting ? (
              <p
                className={cn(
                  "max-w-md text-sm leading-relaxed font-light",
                  tone.supporting,
                )}
              >
                {overlay.supporting}
              </p>
            ) : null}

            {overlay.cta ? (
              <ButtonLink
                href={overlay.cta.href}
                variant="outline"
                className={cn("mt-3 w-fit", tone.button)}
              >
                {overlay.cta.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      ) : null}

      {scrollHint ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-7 flex justify-center md:bottom-10"
        >
          <ChevronDownIcon
            className={cn(
              "size-7 animate-[scroll-hint_2.4s_ease-in-out_infinite]",
              scrollHint === "light" ? "text-paper" : "text-ink",
            )}
          />
        </div>
      ) : null}
    </section>
  );
}
