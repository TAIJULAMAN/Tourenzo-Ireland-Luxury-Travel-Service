export interface MultiDayTourItineraryDay {
  dayNumber: number;
  title: string;
  description: string;
  image?: string;
  hotel?: string;
  activities?: string[];
}

export interface MultiDayTourItem {
  id: string;
  title: string;
  tourDays: number;
  description: string;
  price?: number;
  images: string[];
  departureLocation?: string;
  rating?: number;
  reviewCount?: number;
  itinerary?: MultiDayTourItineraryDay[];
  ratings?: number | string;
  inclusions?: string[];
  exclusions?: string[];
  [key: string]: any;
}

export interface MultiDayTourHeroProps {
  title?: string;
  description?: string;
  backgroundImage?: string;
}

export interface MultiDayTourDetailsHeroProps {
  tour: MultiDayTourItem;
}

export interface MultiDayTourCardProps {
  tour: MultiDayTourItem;
  idx?: number;
}
