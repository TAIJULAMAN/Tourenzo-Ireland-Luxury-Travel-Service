export interface PolicyContent {
  id?: string;
  description: string;
  updatedAt?: string;
  createdAt?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
  serviceType?: "TRANSFER" | "DAY_TRIP" | "MULTI_DAY_TOUR" | "HOURLY" | "GENERAL";
}

export interface FaqProps {
  filterByServiceType?: "TRANSFER" | "DAY_TRIP" | "MULTI_DAY_TOUR" | "HOURLY" | "GENERAL";
  title?: string;
  description?: string;
  limit?: number;
}
