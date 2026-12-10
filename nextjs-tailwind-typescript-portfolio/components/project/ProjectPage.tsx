import type { JSX, ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";

import BackButton from "../BackButton";
import TechStack from "../TechStack";
import ProjectButtonCode from "./ProjectButtonCode";
import ProjectButtonDemo from "./ProjectButtonDemo";
import ProjectHeroOverlay from "./ProjectHeroOverlay";
import ProjectHeroText from "./ProjectHeroText";
import ProjectTextHeading from "./ProjectTextHeading";

type ProjectPageProps = {
  image: StaticImageData;
  title: string;
  subtitle: string;
  techStack: readonly string[];
  codeUrl: string;
  demoUrl: string;
  // contents of the overview paragraph
  children: ReactNode;
};

// shared layout for every project detail page
export default function ProjectPage(props: ProjectPageProps): JSX.Element {
  const { image, title, subtitle, techStack, codeUrl, demoUrl, children } =
    props;

  return (
    <div className="w-full">
      <div className="w-screen h-[50vh] relative">
        <ProjectHeroOverlay />
        <Image
          // decorative: dimmed by the overlay, and the title is right next to it
          alt=""
          className="absolute z-10 object-cover"
          fill
          preload
          src={image}
        />
        <ProjectHeroText title={title} subtitle={subtitle} />
      </div>

      <div className="max-w-7xl mx-auto p-2 grid md:grid-cols-5 gap-8 py-8">
        <div className="col-span-4">
          <ProjectTextHeading />
          {/* children must be inline content (text, links, spans): they render inside a <p> */}
          <p>{children}</p>
          <ProjectButtonCode url={codeUrl} />
          <ProjectButtonDemo url={demoUrl} />
        </div>
        <TechStack data={techStack} />
        <BackButton />
      </div>
    </div>
  );
}
