export interface DayTripVehicle {
  id: string;
  name: string;
  price: number;
  capacity?: number;
  luggageCapacity?: number;
}

export interface DayTripStop {
  id?: string;
  name: string;
  description?: string;
  image?: string;
  durationMinutes?: number;
  price?: number;
  location?: { lat: number; lng: number };
}

export interface DayTripItem {
  id: string;
  title: string;
  from: string;
  to: string;
  description: string;
  images?: string[];
  image?: string;
  travelTimeMinutes?: number;
  groupType?: string;
  price?: number;
  vehicles?: DayTripVehicle[];
  stops?: DayTripStop[];
  highlights?: string[];
  inclusions?: string[];
  exclusions?: string[];
  [key: string]: any;
}

export interface TripCardProps {
  trip: DayTripItem;
  idx?: number;
}

export interface TripGridProps {
  trips: DayTripItem[];
  isLoading?: boolean;
}

export interface TripItineraryProps {
  trip: DayTripItem;
}

export interface DayTripsDetailsHeroProps {
  trip: DayTripItem;
}

export interface DayTripMapProps {
  origin: string;
  destination: string;
  stops?: DayTripStop[];
}

export interface DayTripPhotosModalProps {
  isOpen: boolean;
  onClose: () => void;
  trip?: any;
  allImages: string[];
  initialPhotoIndex?: number | null;
  title?: string;
}

export interface DayTripAtAGlanceProps {
  trip: DayTripItem;
  pickupLocation?: string;
  dropoffLocation?: string;
}
