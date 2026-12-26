export interface ProjectMedia {
  id: string;
  url: string;
  /** Night photo of the same subject. Without one, `url` is also shown in dark mode. */
  darkUrl?: string;
  alt?: Record<string, string>;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  translationKey?: string;
  category: string;
  categoryTranslationKey?: string;
  featured: boolean;
  featureMediaNarrow: ProjectMedia;
  featureMediaWide: ProjectMedia;
  media: ProjectMedia[];
  description: string;
  contribution: string[];
  date: string;
} 