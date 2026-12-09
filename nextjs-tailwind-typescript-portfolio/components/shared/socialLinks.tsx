import type { JSX } from "react";
import { BsFillPersonLinesFill } from "react-icons/bs";
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";

export type SocialLink = {
  id: "github" | "linkedin" | "twitter" | "resume";
  label: string;
  href: string;
  icon: JSX.Element;
  // icon colour; each consumer adds its own size/shape classes
  colorClass: string;
};

// single source of truth for social/contact links used across the site
export const socialLinks: readonly SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/milliorn",
    icon: <FaGithub />,
    colorClass: "",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/scott-milliorn/",
    icon: <FaLinkedinIn />,
    colorClass: "text-sky-600",
  },
  {
    id: "twitter",
    label: "Twitter",
    href: "https://twitter.com/scottmilliorn",
    icon: <FaTwitter />,
    colorClass: "text-sky-500",
  },
  {
    id: "resume",
    label: "Resume",
    href: "https://milliorn.github.io/digital-resume/",
    icon: <BsFillPersonLinesFill />,
    colorClass: "text-pink-500",
  },
];

// base classes for the large round buttons in the hero and contact sections
export const largeSocialButtonClass =
  "rounded-full shadow-lg shadow-gray-400 p-6 cursor-pointer hover:scale-110 ease-in duration-300";

// class string for a round social icon button
export function socialButtonClass(base: string, link: SocialLink): string {
  return link.colorClass ? `${base} ${link.colorClass}` : base;
}
