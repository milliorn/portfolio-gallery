import type { JSX } from "react";
import Link from "next/link";

// Code link styled as a button, found in project pages
export default function ProjectButtonCode(props: { url: string }): JSX.Element {
  const { url } = props;
  return (
    <Link
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block px-8 py-2 mt-4 mr-8 shadow-xl shadow-gray-400 rounded-xl uppercase bg-gradient-to-r from-[#4F46E5] to-[#60A5FA] text-white"
    >
      Code
    </Link>
  );
}
