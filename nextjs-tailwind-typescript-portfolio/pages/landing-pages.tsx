import type { JSX } from "react";
import Link from "next/link";

import travelAgencyImg from "../public/assets/projects/travel-agency.png";

import ProjectPage from "../components/project/ProjectPage";

const techStack = [
  "React",
  "Tailwind",
  "TypeScript",
  "NextJs",
  "AstroJs",
] as const;

// projects landing page
export default function LandingPage(): JSX.Element {
  return (
    <ProjectPage
      image={travelAgencyImg}
      title="Landing Pages"
      subtitle="React, Tailwind CSS"
      techStack={techStack}
      codeUrl="https://github.com/milliorn?tab=repositories&q=landing&type=&language=&sort="
      demoUrl="https://milliorn.github.io/travel-agency/"
    >
      I built many mock landing pages with various technologies. The objective
      was to learn front-end technologies and frameworks. The SpaceX landing
      page was made with{" "}
      <Link
        href="https://milliorn.github.io/SpaceX-Website/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 cursor-pointer"
      >
        AstroJs
      </Link>
      .{" "}
      <span>
        The newest framework I have begun to use is NextJs, which is what I used
        to build this{" "}
      </span>
      <Link
        href="https://github.com/milliorn/Portfolio"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 cursor-pointer"
      >
        portfolio
      </Link>
      .
    </ProjectPage>
  );
}
