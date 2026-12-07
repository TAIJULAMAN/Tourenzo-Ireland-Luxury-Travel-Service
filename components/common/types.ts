import { ReactNode } from "react";

export interface DateTimePickerProps {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  time?: string;
  setTime: (time: string) => void;
  onClose: () => void;
  isTimeDisabled?: (date: Date | undefined, time: string) => boolean;
  minDate?: Date;
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  showBackButton?: boolean;
  backButtonText?: string;
  backButtonHref?: string;
  actions?: ReactNode;
}

export interface FeatureBadgeProps {
  icon?: ReactNode;
  label: string;
  description?: string;
  variant?: "primary" | "indigo" | "emerald" | "amber" | "default";
}

export interface HeroTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  tabs?: Array<{ id: string; label: string; icon?: ReactNode }>;
}

export interface TestimonialItem {
  id: string | number;
  name: string;
  role?: string;
  avatar?: string;
  rating: number;
  comment: string;
  location?: string;
  date?: string;
}

export interface UserAvatarProps {
  src?: string;
  name?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export interface LoadingProps {
  message?: string;
  className?: string;
}

export interface CounterStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  size?: "sm" | "md";
  className?: string;
}

export interface ChecklistItem {
  text: string;
  included?: boolean;
}

export interface FeatureChecklistProps {
  title?: string;
  items: ChecklistItem[];
  className?: string;
}


