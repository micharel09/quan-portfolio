import { PortfolioSite } from "@/components/portfolio-site";
import { homeCopy, pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata(homeCopy.title, homeCopy.description, "/");

export default function Home() {
  return <PortfolioSite page="home" />;
}
