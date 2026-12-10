import type { JSX } from "react";
import Link from "next/link";

import currentWeatherImg from "../public/assets/projects/current-weather.png";

import ProjectPage from "../components/project/ProjectPage";

const techStack = [
  "React",
  "JavaScript",
  "Accordion",
  "Paginate",
  "Tailwind CSS",
  "API",
] as const;

// weather page
export default function Weather(): JSX.Element {
  return (
    <ProjectPage
      image={currentWeatherImg}
      title="Current Weather"
      subtitle="React, JavaScript, Tailwind CSS"
      techStack={techStack}
      codeUrl="https://github.com/milliorn/Current-Weather"
      demoUrl="https://milliorn.github.io/Current-Weather/"
    >
      This is one of my favorite and most personally useful apps. I created it
      to address some features I find lacking in other apps. I can now check the
      weather reported from thousands of cities worldwide using the{" "}
      <Link
        href="https://openweathermap.org/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 cursor-pointer"
      >
        OpenWeather API
      </Link>
      .{" "}
      <span>
        The API gets precise results by using the latitude and longitude in the
        request, which are provided by the{" "}
      </span>
      <Link
        href="https://rapidapi.com/wirefreethought/api/geodb-cities"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 cursor-pointer"
      >
        GeoDB Cities API
      </Link>
      .{" "}
      <span>
        React Accordion and Pagination are used, so you simply search for a
        city, select a result, and the response creates a weather forecast with
        collapse/expand elements for the daily forecast.
      </span>
    </ProjectPage>
  );
}
