import type { JSX } from "react";

import gatsbyRecipeImg from "../public/assets/projects/gatsbyrecipes.png";

import ProjectPage from "../components/project/ProjectPage";

const techStack = [
  "GatsbyJs",
  "GatsbyCloud",
  "GraphQL",
  "Contentful CMS",
  "React-Helmet",
  "Slugify",
] as const;

// recipes page
export default function Recipes(): JSX.Element {
  return (
    <ProjectPage
      image={gatsbyRecipeImg}
      title="Gatsby Recipes"
      subtitle="GatsbyJs, Contentful CMS, GraphQL"
      techStack={techStack}
      codeUrl="https://github.com/milliorn/Recipe-Page"
      demoUrl="https://gatsbyrecipes.gatsbyjs.io/"
    >
      GatsbyJS was the first static site generator I used to build websites.
      This is my favorite since it contains cooking recipes I personally use.
      I like to cook and needed a way to keep up with recipes I enjoyed
      making. Pages are generated with the help of Contentful CMS and GraphQL.
    </ProjectPage>
  );
}
