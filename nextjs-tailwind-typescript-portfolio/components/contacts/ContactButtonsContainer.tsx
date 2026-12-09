import type { JSX } from "react";
import Link from "next/link";
import ContactButton from "./ContactButton";
import {
  largeSocialButtonClass,
  socialButtonClass,
  socialLinks,
} from "../shared/socialLinks";

// container to hold contact buttons
export default function ContactButtonsContainer(): JSX.Element {
  return (
    <div className="flex items-center justify-between max-w-xs m-auto py-4">
      {socialLinks.map((link) => (
        <Link
          aria-label={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          key={link.id}
        >
          <ContactButton
            className={socialButtonClass(largeSocialButtonClass, link)}
            button={link.icon}
          />
        </Link>
      ))}
    </div>
  );
}
