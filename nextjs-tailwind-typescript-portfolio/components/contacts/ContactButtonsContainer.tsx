import type { JSX } from "react";
import SocialLinkList from "../shared/SocialLinkList";
import { largeSocialButtonClass, socialLinks } from "../shared/socialLinks";

// container to hold contact buttons
export default function ContactButtonsContainer(): JSX.Element {
  return (
    <SocialLinkList
      links={socialLinks}
      className="flex items-center justify-between max-w-xs m-auto py-4"
      buttonClass={largeSocialButtonClass}
    />
  );
}
