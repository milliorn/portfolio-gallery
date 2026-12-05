import type { JSX } from "react";
import Link from "next/link";
import ContactButton from "./ContactButton";
import { socialButtonClass, socialLinks } from "../shared/socialLinks";

const buttonClass =
  "rounded-full shadow-lg shadow-gray-400 p-6 cursor-pointer hover:scale-110 ease-in duration-300";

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
            className={socialButtonClass(buttonClass, link)}
            button={link.icon}
          />
        </Link>
      ))}
    </div>
  );
}
