export interface Task {
  id: string;
  category: 'profile' | 'content' | 'ads' | 'gmb';
  title: string;
  description: string;
  completed: boolean;
}

export interface CalendarItem {
  day: string;
  instagramAction: string;
  whatsappAction: string;
  focus: 'venda' | 'branding' | 'engajamento';
}

export interface AdCampaign {
  id: string;
  name: string;
  objective: string;
  audience: string;
  budget: string;
  copy: string;
  imageAlt: string;
}

export type ViewState = 'dashboard' | 'calendar' | 'ads' | 'ai-assistant';
