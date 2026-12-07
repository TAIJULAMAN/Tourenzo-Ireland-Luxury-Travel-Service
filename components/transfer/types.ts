export interface TransferVehicle {
  id: string;
  name: string;
  price: number;
  capacity?: number;
  luggageCapacity?: number;
  image?: string;
}

export interface TransferRouteItem {
  id?: string;
  title?: string;
  h1?: string;
  from?: string;
  to?: string;
  description?: string;
  travelTimeMinutes?: number;
  distanceKm?: number;
  price?: number;
  image?: string;
  images?: string[];
  ratings?: number;
  rating?: number;
  reviewCount?: number;
  vehicles?: TransferVehicle[];
  serviceType?: "PRIVATE_TRANSFER" | "AIRPORT_TRANSFER" | "DAY_TRIP" | string;
  slug?: string;
  [key: string]: any;
}

export interface TransferDetailsHeroProps {
  transferRoute?: TransferRouteItem;
}

export interface TransferItineraryProps {
  transferRoute?: TransferRouteItem;
}

export interface TransferJourneyAtAGlanceProps {
  transferRoute?: TransferRouteItem;
  pickupLocation: string;
  dropoffLocation: string;
}

export interface TransferSearchCardProps {
  transfer: TransferRouteItem;
  idx?: number;
}
