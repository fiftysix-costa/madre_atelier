import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Banner } from "@/components/sections/banner";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { TextSection } from "@/components/sections/text-section";
import { siteConfig } from "@/config/site";
import { homeBlocks } from "@/lib/content/home";
import type { HomeBlock } from "@/lib/content/types";

function renderBlock(block: HomeBlock, isLeadBanner: boolean) {
  switch (block.type) {
    case "banner":
      return (
        <Banner
          key={block.id}
          block={block}
          headingLevel={isLeadBanner ? 1 : 2}
        />
      );
    case "announcement":
      return <AnnouncementBar key={block.id} items={block.items} />;
    case "productShowcase":
      return <ProductShowcase key={block.id} block={block} />;
    case "text":
      return <TextSection key={block.id} block={block} />;
  }
}

export default function HomePage() {
  const leadBanner = homeBlocks.find((block) => block.type === "banner");
  // The lead banner only carries the h1 when it actually renders a headline;
  // with a text-free hero the page supplies one for assistive tech instead.
  const leadBannerHasHeadline = leadBanner?.overlay != null;

  return (
    <>
      {leadBannerHasHeadline ? null : (
        <h1 className="sr-only">
          {siteConfig.name} — ateliê handmade, Coleção Retorno 26
        </h1>
      )}

      {homeBlocks.map((block) =>
        renderBlock(block, leadBannerHasHeadline && block.id === leadBanner?.id),
      )}
    </>
  );
}
