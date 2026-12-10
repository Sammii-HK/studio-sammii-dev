import Image from "next/image";
import type { CSSProperties } from "react";
import type { ProjectShot } from "@/lib/project-media";

/**
 * A product screenshot shown whole at its own proportions. Where a dark capture exists, both are rendered and
 * CSS picks the one matching the active Studio theme (see `.themed-frame` in globals.css). Reused by the home
 * page, the Work page and the case studies.
 */
export default function ThemedImage({
  shot,
  sizes,
  priority = false,
  className = "",
  force,
}: {
  shot: ProjectShot;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Set by the case-study comparison toggle to override the site theme for this figure. */
  force?: "light" | "dark";
}) {
  const { image, imageDark, imageAlt, imageSize, imageBg, imageBgDark } = shot;
  const paired = Boolean(imageDark);
  // A pair loads both captures (the hidden one at low priority) so a theme switch never waits on the network.
  const loading = paired && !priority ? ({ loading: "eager", fetchPriority: "low" } as const) : {};
  const common = { width: imageSize.width, height: imageSize.height, sizes, className: "h-auto w-full", ...loading };
  return (
    <div
      className={`themed-frame ${className}`}
      data-force={force}
      style={{ "--frame-light": imageBg, "--frame-dark": imageBgDark ?? imageBg } as CSSProperties}
    >
      <Image src={image} alt={imageAlt} priority={priority} {...common} {...(paired ? { className: "t-light h-auto w-full" } : {})} />
      {paired && (
        <Image src={imageDark!} alt={imageAlt} {...common} className="t-dark h-auto w-full" priority={priority} />
      )}
    </div>
  );
}
