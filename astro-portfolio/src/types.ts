export type BlogFrontMatter = {
  // Optional and unused: no Blog-layout page sets it and Blog.astro doesn't render it.
  date?: string | number | Date;
  poster: string;
  subtitle: string;
  title: string;
};
