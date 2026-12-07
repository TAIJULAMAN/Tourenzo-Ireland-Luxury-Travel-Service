export interface TransferSearchParams {
  pickup?: string;
  dropoff?: string;
  tripType?: "one-way" | "return";
  serviceType?: "TRANSFER" | "AIRPORT_TRANSFER";
  pickupDate?: string;
  pickupTime?: string;
  returnDate?: string;
  returnTime?: string;
  adults?: number;
  children?: number;
  extraBags?: number;
}

export interface TransferSearchHeroProps {
  initialPickup?: string;
  initialDropoff?: string;
}
