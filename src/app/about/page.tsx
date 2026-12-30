import { PortfolioSite } from "@/components/portfolio-site";
import { copy } from "@/lib/portfolio-data";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata(
  "About — Trần Minh Quân",
  `${copy.section.about.en}. ${copy.about.body.en}`,
  "/about",
);

export default function AboutPage() {
  return <PortfolioSite page="about" />;
}
