export type LinkType = 'external' | 'github' | 'instagram' | 'linkedin' | 'mail';

export interface ContentLink {
  type: LinkType;
  link: string;
}

export interface NavItem {
  label: string;
  id: string;
}

export interface ResponsiveImage {
  src: string;
  srcset: string;
  sizes: string;
  width: number;
  height: number;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  url: string;
  consultancy?: string;
  consultancyUrl?: string;
  start: { iso: string; label: string };
  end?: { iso: string; label: string };
  tasksHtml: string;
}

export interface ArchiveProject {
  id: string;
  name: string;
  company?: string;
  year: number;
  techstack: string[];
  links: ContentLink[];
  url?: string;
  descriptionHtml: string;
  image?: ResponsiveImage;
}
