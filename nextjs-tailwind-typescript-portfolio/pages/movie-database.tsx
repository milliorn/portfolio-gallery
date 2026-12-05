import type { JSX } from "react";
import Link from "next/link";

import movieDatabaseImg from "../public/assets/projects/movie-database.png";

import ProjectPage from "../components/project/ProjectPage";

const techStack = [
  "React",
  "Netlify",
  "TypeScript",
  "Prop Types",
  "Styled Components",
  "Router",
  "TMDB API",
] as const;

// movie database page
export default function MovieDatabase(): JSX.Element {
  return (
    <ProjectPage
      image={movieDatabaseImg}
      title="Movie Database"
      subtitle="React, TypeScript, Netlify"
      techStack={techStack}
      codeUrl="https://github.com/milliorn/Movie-Database"
      demoUrl="https://reactjs-movie-database.netlify.app/"
    >
      My first venture into TypeScript, React Router, Styled Components, and
      Prop Types. I learned numerous things on this project during a time when
      React was beginning to migrate away from FunctionComponent and Classes
      into Components and Props as seen{" "}
      <Link
        href="https://reactjs.org/docs/components-and-props.html"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 cursor-pointer"
      >
        here.{" "}
      </Link>
      <span>
        Custom hooks are used here along with useEffect, including use of
        State. This site is made possible with{" "}
      </span>
      <Link
        href="https://www.themoviedb.org/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 cursor-pointer"
      >
        The Movie Database API.{" "}
      </Link>
    </ProjectPage>
  );
}
