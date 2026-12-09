import type { MarkdownLayoutProps } from "astro";
import type { BlogFrontMatter } from "../types";

export type MainProps = {
  title: string;
};

export type BlogProps = MarkdownLayoutProps<BlogFrontMatter>;
