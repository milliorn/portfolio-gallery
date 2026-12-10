import type { JSX } from "react";
import Link from "next/link";

import dictionaryImg from "../public/assets/projects/dictionary.png";

import ProjectPage from "../components/project/ProjectPage";

const techStack = [
  "React",
  "JavaScript",
  "React-Emotion",
  "React-Icons",
  "Material-UI",
  "Axios",
  "Netlify",
] as const;

// dictionary page
export default function Dictionary(): JSX.Element {
  return (
    <ProjectPage
      image={dictionaryImg}
      title="Dictionary"
      subtitle="React, JavaScript, Material-UI"
      techStack={techStack}
      codeUrl="https://github.com/milliorn/UI-Dictionary"
      demoUrl="https://react-material-ui-dictionary.netlify.app/"
    >
      I experimented with a few frontend CSS frameworks. This is the result of
      one of those experiments, using Material-UI. Using this framework, I built
      my first project with a light/dark mode toggle. The{" "}
      <Link
        href="https://dictionaryapi.dev/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 cursor-pointer"
      >
        Free Dictionary API
      </Link>{" "}
      <span>was used here to get results in 12 languages.</span>
    </ProjectPage>
  );
}
