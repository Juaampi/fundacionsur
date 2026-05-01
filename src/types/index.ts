export type ContentStatus = "draft" | "published";

export type ClassContent = {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  file_url: string;
  file_path?: string | null;
  image_url?: string | null;
  image_path?: string | null;
  status: ContentStatus;
  created_at?: string;
  updated_at?: string;
};

export type HeroMetric = {
  label: string;
  value: string;
};

export type Program = {
  title: string;
  description: string;
  bullets: string[];
};

export type NewsItem = {
  title: string;
  description: string;
  date: string;
};
