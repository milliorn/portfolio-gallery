import type { JSX } from "react";
import Link from "next/link";
import {
  largeSocialButtonClass,
  socialButtonClass,
  socialLinks,
} from "../shared/socialLinks";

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
          <div className={socialButtonClass(largeSocialButtonClass, link)}>
            {link.icon}
          </div>
        </Link>
      ))}
    </div>
  );
}
