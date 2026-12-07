export interface AlianModule {
  id: string;
  title: string;
  description: string;
  icon: string;
  slug: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: string[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}
