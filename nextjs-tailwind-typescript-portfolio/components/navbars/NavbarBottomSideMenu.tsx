import type { JSX } from "react";
import Link from "next/link";

import { socialButtonClass, socialLinks } from "../shared/socialLinks";

const buttonClass =
  "rounded-full shadow-lg shadow-gray-400 p-3 cursor-pointer hover:scale-105 ease-in duration-300";

// the side menu lists LinkedIn first
const sideMenuOrder = ["linkedin", "github", "twitter", "resume"] as const;
const sideMenuLinks = sideMenuOrder.map(
  (id) => socialLinks.find((link) => link.id === id)!,
);

// bottom section of global side menu navbar
export default function NavbarBottomSideMenu(): JSX.Element {

  return (
    <div className="pt-40">
      <p className="uppercase tracking-widest text-indigo-600">
        Let&#39;s Connect
      </p>

      <div className="flex items-center justify-evenly my-4 w-full sm:w-4/5">
        {sideMenuLinks.map((link) => (
          <Link
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            key={link.id}
          >
            <div className={socialButtonClass(buttonClass, link)}>
              {link.icon}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
