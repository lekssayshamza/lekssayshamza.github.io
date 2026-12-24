import data from "@/content/article-index.json";
export type Article = {
  slug: string;
  title: string;
  category: string;
  description: string;
  date: string;
  tags: string[];
  minutes: number;
  headings: { id: string; text: string }[];
};
export const articles: Article[] = data;
