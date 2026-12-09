import type { JSX } from "react";
import SocialLinkList from "../shared/SocialLinkList";
import { largeSocialButtonClass, socialLinks } from "../shared/socialLinks";

// hero links component that creates buttons in hero
export default function HeroLinks(): JSX.Element {
  return (
    <SocialLinkList
      links={socialLinks}
      className="flex items-center justify-between max-w-sm m-auto py-4"
      buttonClass={largeSocialButtonClass}
    />
  );
}
