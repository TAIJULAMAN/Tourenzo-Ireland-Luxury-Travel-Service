import { ReactNode } from "react";

export interface AboutStatItem {
  value: string;
  label: string;
}

export interface ValueCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}

export interface StorySectionProps {
  heading?: string;
  paragraphs?: string[];
  imageSrc?: string;
}
