import type { JSX } from "react";

import openAiImg from "../public/assets/projects/open-ai-onrender.png";

import ProjectPage from "../components/project/ProjectPage";

const techStack = ["ExpressJs", "Open AI", "SweetAlert2", "Render"] as const;

// open ai page
export default function OpenAi(): JSX.Element {
  return (
    <ProjectPage
      image={openAiImg}
      title="Open AI Image Generator"
      subtitle="OpenAI, NodeJS, ExpressJS, Render"
      techStack={techStack}
      codeUrl="https://github.com/milliorn/image-generator"
      demoUrl="https://image-generator-pbvf.onrender.com/"
    >
      I have been wanting to learn more about NodeJs, along with ExpressJs. I
      used them to create my first web service hosted on Render. This site will
      generate images from user input using the OpenAI API. The backend was
      scaffolded using ExpressJs.
    </ProjectPage>
  );
}
