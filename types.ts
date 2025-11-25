export interface DailyStory {
  headline: string;
  subheadline: string;
  author: string;
  location: string;
  date: string;
  content: string; // Markdown formatted
  readTime: string;
  tags: string[];
}

export interface LogoConcept {
  id: string;
  title: string;
  description: string;
  visualMetaphor: string;
  fontSuggestion: string;
  svg: string; // Raw SVG string for rendering
}

export interface BrandBrief {
  name: string;
  tagline: string;
  tone: string[];
  mission: string;
}

export enum AppView {
  READER = 'READER',
  BRAND_KIT = 'BRAND_KIT'
}