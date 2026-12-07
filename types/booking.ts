export type ServiceType =
  | "PRIVATE_TRANSFER"
  | "AIRPORT_TRANSFER"
  | "DAY_TRIP"
  | "MULTI_DAY_TOUR"
  | "HOURLY";

export type TripType = "one-way" | "return" | "round-trip";

export interface BookingStopItem {
  id?: string;
  name: string;
  price: number;
  durationMinutes?: number;
  description?: string;
  image?: string;
}

export interface BookingSessionData {
  serviceType: string;
  tripType: string;
  pickup: string;
  dropoff: string;
  destination: string;
  date: string;
  time: string;
  adults: number;
  children: number;
  extraBags: number;
  selectedStops: BookingStopItem[];
  selectedVehicleId?: string;
  selectedVehicles?: string;
  carPrice?: number;
  transportPrice?: number;
  totalPrice?: number;
  returnDate?: string;
  returnTime?: string;
  hourlyDuration?: string;
  id?: string;
  [key: string]: any;
}
