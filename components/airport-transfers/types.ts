export interface PopularTransferRoutesProps {
  initialLocation?: string;
}

export interface AirportTransferHeroProps {
  defaultPickup?: string;
  onSearch?: (location: string) => void;
}

export interface AirportTransferRoute {
  id: string;
  from: string;
  to: string;
  duration?: string | number;
  price?: number;
  image?: string;
  images?: string[];
  distanceKm?: number;
  serviceType?: "AIRPORT_TRANSFER" | "PRIVATE_TRANSFER";
  vehicles?: Array<{
    id: string;
    name: string;
    price: number;
    capacity?: number;
  }>;
}

export interface JourneyDetailsRouteInfo {
  origin: string;
  destination: string;
  date?: string;
  time?: string;
  passengers?: number;
  luggage?: number;
  estimatedPrice?: number;
}

export type { TransferRouteItem } from "../transfer/types";

