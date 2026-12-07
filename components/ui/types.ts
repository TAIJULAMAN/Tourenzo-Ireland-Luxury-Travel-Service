import { ReactNode } from "react";

export interface SectionHeaderProps {
  title: ReactNode;
  subtitle?: string;
  description?: ReactNode;
  alignment?: "left" | "center";
  className?: string;
  isMainHeading?: boolean;
  titleClassName?: string;
  descriptionClassName?: string;
}

export type ButtonVariant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
export type ButtonSize = "default" | "sm" | "lg" | "icon";

export type BadgeVariant = "default" | "secondary" | "destructive" | "outline";
