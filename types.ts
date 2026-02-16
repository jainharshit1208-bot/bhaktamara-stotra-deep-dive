
export interface User {
  email: string;
  name: string;
}

export interface Kavya {
  id: number;
  sanskrit: string;
  meanings: string;
  tags?: string[];
}

export enum FilterType {
  ALL = 'All'
}

export type ViewMode = 'home' | 'bhaktamara';

export interface StotraMeta {
  id: ViewMode;
  name: string;
  author: string;
  description: string;
  count: number;
  isAvailable: boolean;
  image?: string;
}
