import type { JSX } from "react";
import Link from "next/link";
import ContactButton from "./ContactButton";
import { contactButtons } from "./contactButtons";

// container to hold contact buttons
export default function ContactButtonsContainer(): JSX.Element {
  return (
    <div className="flex items-center justify-between max-w-xs m-auto py-4">
      {contactButtons.map((e) => (
        <Link aria-label={e.label} href={e.href} target="_blank" rel="noopener noreferrer" key={e.label}>
          <ContactButton className={e.className} button={e.button} />
        </Link>
      ))}
    </div>
  );
}
