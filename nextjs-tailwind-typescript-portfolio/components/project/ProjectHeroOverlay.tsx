import type { JSX } from "react";

// overlay found on project hero image
export default function ProjectHeroOverlay(): JSX.Element {
  return (
    <div className="absolute top-0 left-0 w-full h-[50vh] bg-black/80 z-20" />
  );
}
