import React from "react";

export interface HourlyBookingState {
  pickupLocation: string;
  duration: string; // e.g., "2", "3", "4"
  date?: Date;
  time: string;
  adults: number;
  children: number;
  infants: number;
  extraBags: number;
}

export interface HeroDurationProps {
  isDurationOpen: boolean;
  setIsDurationOpen: (open: boolean) => void;
  duration: string;
  setDuration: (duration: string) => void;
  durationTooltip: string;
}

export interface HeroPassengersProps {
  isPassengersOpen: boolean;
  setIsPassengersOpen: (open: boolean) => void;
  adults: number;
  setAdults: React.Dispatch<React.SetStateAction<number>>;
  children: number;
  setChildren: React.Dispatch<React.SetStateAction<number>>;
  infants: number;
  setInfants: React.Dispatch<React.SetStateAction<number>>;
}

export interface HeroLuggageProps {
  isLuggageOpen: boolean;
  setIsLuggageOpen: (open: boolean) => void;
  extraBags: number;
  setExtraBags: React.Dispatch<React.SetStateAction<number>>;
}

export interface HeroDateTimeProps {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  time: string;
  setTime: (time: string) => void;
  isCalendarOpen: boolean;
  setIsCalendarOpen: (open: boolean) => void;
  isTimeDisabled: (date: Date | undefined, time: string) => boolean;
}

export interface HeroPickupLocationProps {
  pickupLocation: string;
  setPickupLocation: (value: string) => void;
  suggestions: any[];
  isSearching: boolean;
  onSelectSuggestion: (description: string) => void;
}
