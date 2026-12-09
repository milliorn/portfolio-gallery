import type { JSX } from "react";
import Link from "next/link";

import type { SocialLink } from "./socialLinks";

// row of round social icon links that open in a new tab
export default function SocialLinkList(props: {
  links: readonly SocialLink[];
  // layout of the row
  className: string;
  // size/shape of each round button; the link's colour is appended
  buttonClass: string;
}): JSX.Element {
  const { links, className, buttonClass } = props;
  return (
    <div className={className}>
      {links.map((link) => (
        <Link
          key={link.id}
          aria-label={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div
            className={
              link.colorClass ? `${buttonClass} ${link.colorClass}` : buttonClass
            }
          >
            {link.icon}
          </div>
        </Link>
      ))}
    </div>
  );
}
