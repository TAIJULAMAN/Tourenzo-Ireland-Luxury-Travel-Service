import { ReactNode, RefObject } from "react";

export type HeroServiceTab = "transfer" | "dayTrips" | "multiDayTours" | "hourly";
export type TripType = "one-way" | "return";

export interface BookingDetailsInputsProps {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  time: string;
  setTime: (time: string) => void;
  isCalendarOpen: boolean;
  setIsCalendarOpen: (open: boolean) => void;
  today: Date;
  isTimeDisabled: (date: Date | undefined, time: string) => boolean;
  extraBags: number;
  setExtraBags: (val: number) => void;
  tripType?: string;
  activeTab?: string;
  returnDate?: Date | undefined;
  setReturnDate?: (date: Date | undefined) => void;
  returnTime?: string;
  setReturnTime?: (time: string) => void;
  isReturnCalendarOpen?: boolean;
  setIsReturnCalendarOpen?: (open: boolean) => void;
  isReturnTimeDisabled?: (time: string) => boolean;
}

export interface LocationInputsProps {
  activeTab: string;
  pickupRef: RefObject<HTMLDivElement | null>;
  pickupLocation: string;
  setPickupLocation: (val: string) => void;
  setPValue: (val: string, shouldFetchData?: boolean) => void;
  showPickupDropdown: boolean;
  setShowPickupDropdown: (show: boolean) => void;
  pStatus: string;
  pData: google.maps.places.AutocompletePrediction[];
  isOutOfRange: (desc: string) => boolean;
  handlePickupSelect: (desc: string) => void;

  dropoffRef: RefObject<HTMLDivElement | null>;
  dropoffLocation: string;
  setDropoffLocation: (val: string) => void;
  setDValue: (val: string, shouldFetchData?: boolean) => void;
  showDropoffDropdown: boolean;
  setShowDropoffDropdown: (show: boolean) => void;
  dStatus: string;
  dData: google.maps.places.AutocompletePrediction[];
  handleDropoffSelect: (desc: string) => void;

  adults: number;
  setAdults: (val: number) => void;
  children: number;
  setChildren: (val: number) => void;
  totalPassengers: number;
}

export interface TripTypeSelectorProps {
  activeTab: string;
  tripType: string;
  setTripType: (type: string) => void;
  duration: number;
  setDuration: (val: number) => void;
}

export interface MapRouteLocation {
  lat?: number;
  lng?: number;
  name: string;
}

export interface MapRouteProps {
  pickup?: MapRouteLocation;
  dropoff?: MapRouteLocation;
  origin?: string;
  destination?: string;
  className?: string;
}

import type { DayTripItem } from "@/components/day-trips/types";
import type { MultiDayTourItem } from "@/components/multi-day-tours/types";
import type { TransferRouteItem } from "@/components/transfer/types";

export interface PopularDayTripCardProps {
  trip: DayTripItem;
  idx?: number;
}

export interface PopularMultiDayTourCardProps {
  tour: MultiDayTourItem;
  idx?: number;
}

export interface PrivateTransferCardProps {
  transfer: TransferRouteItem;
  idx?: number;
}
