import type { MediaImage } from "@/lib/commerce/types";

/** Inline run of copy — plain string, or a link. Keeps rich text data-driven. */
export type Inline = string | { text: string; href: string };

export type Paragraph = Inline[];

export interface BannerOverlay {
  eyebrow: string | null;
  headline: string;
  supporting: string | null;
  cta: { label: string; href: string } | null;
  align: "left" | "center";
  /** Tone of the text sitting on the image, not of the image itself. */
  tone: "light" | "dark";
}

export interface BannerBlock {
  type: "banner";
  id: string;
  image: MediaImage;
  /** Optional art-directed variant for narrow viewports. */
  mobileImage: MediaImage | null;
  height: "full" | "tall" | "medium";
  priority: boolean;
  overlay: BannerOverlay | null;
  /**
   * Logo variant a transparent header needs while sitting over this banner —
   * pick the one that contrasts with the top of the image. Defaults to dark.
   */
  headerLogo?: "dark" | "light";
  /**
   * Renders a discreet scroll cue at the foot of the banner. The value picks
   * the contrast against the bottom of the image; omit it for no cue.
   */
  scrollHint?: "dark" | "light";
}

export interface AnnouncementBlock {
  type: "announcement";
  id: string;
  items: string[];
}

export interface ProductShowcaseBlock {
  type: "productShowcase";
  id: string;
  title: string;
  categorySlug: string | null;
  limit: number;
  viewAll: { label: string; href: string } | null;
}

export interface TextBlock {
  type: "text";
  id: string;
  title: string;
  paragraphs: Paragraph[];
}

export type HomeBlock =
  | BannerBlock
  | AnnouncementBlock
  | ProductShowcaseBlock
  | TextBlock;
