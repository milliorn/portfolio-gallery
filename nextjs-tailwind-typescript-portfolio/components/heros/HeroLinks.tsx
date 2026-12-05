import type { JSX } from "react";
import Link from "next/link";
import { socialButtonClass, socialLinks } from "../shared/socialLinks";

const buttonClass =
  "rounded-full shadow-lg shadow-gray-400 p-6 cursor-pointer hover:scale-110 ease-in duration-300";

// hero links component that creates buttons in hero
export default function HeroLinks(): JSX.Element {
  return (
    <div className="flex items-center justify-between max-w-sm m-auto py-4">
      {socialLinks.map((link) => (
        <Link
          key={link.id}
          aria-label={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className={socialButtonClass(buttonClass, link)}>
            {link.icon}
          </div>
        </Link>
      ))}
    </div>
  );
}
