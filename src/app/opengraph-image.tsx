import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { heroPortrait } from "@/lib/portfolio-media";
import { sharingImage } from "@/lib/site-metadata";

export const alt = sharingImage.alt;
export const size = { width: sharingImage.width, height: sharingImage.height };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portrait = await readFile(join(process.cwd(), "public", heroPortrait), "base64");
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders embedded image data.
    <img src={`data:image/png;base64,${portrait}`} alt={alt} {...size} style={{ objectFit: "cover" }} />,
    size,
  );
}
