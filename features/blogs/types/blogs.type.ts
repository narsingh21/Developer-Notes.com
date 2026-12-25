export type BlogSection = {
  heading: string;
  paragraphs?: string[];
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
