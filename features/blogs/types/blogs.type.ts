export type BlogCodeSnippet = {
  title: string;
  language: string;
  code: string;
};

export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  codeSnippets?: BlogCodeSnippet[];
  items?: {
    title: string;
    description: string;
  }[];
};

export type BlogCardProps = {
  id: number;
  slug: string;
  image: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  readTime: string;
  sections: BlogSection[];
};
