export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  icon: string;
  highlights: string[];
  documentsRequired?: string[];
  targetAudience?: string;
  creditLines?: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  city: string;
  initials: string;
  activity: 'Agricultura' | 'Pecuária' | 'Mista' | 'Geral';
}

export interface BenefitItem {
  id: string;
  icon: string;
  title: string;
  desc: string;
}

export interface StepItem {
  step: number;
  title: string;
  desc: string;
  details?: string;
}

export interface RuralSystemItem {
  id: string;
  name: string;
  acronym: string;
  organ: string;
  category: 'fundiario' | 'ambiental' | 'fiscal' | 'maranhao';
  categoryLabel: string;
  description: string;
  requiredInfo: string[];
  url: string;
  highlight?: boolean;
}

export interface ConsultationFormData {
  name: string;
  phone: string;
  city: string;
  serviceType: string;
  propertyArea: string;
  activityType: string;
  hasCAR: boolean;
  notes: string;
}
