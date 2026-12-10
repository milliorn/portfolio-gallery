import type { JSX } from "react";

// overlay text found on top of project hero pages
export default function ProjectHeroText(props: {
  title: string;
  subtitle: string;
}): JSX.Element {
  const { title, subtitle } = props;
  return (
    <div className="absolute top-2/3 max-w-7xl w-full left-1/2 right-1/2 translate-x-[-50%] translate-y-[-50%] text-white z-20 p-2">
      {/* the page's main heading; sized like an h2 to keep the original look */}
      <h1 className="py-2 text-3xl sm:text-4xl">{title}</h1>
      <p className="font-bold">{subtitle}</p>
    </div>
  );
}
