import { ReactNode } from "react";

export interface ClientLayoutProps {
  children: ReactNode;
}

export interface HeaderProps {
  className?: string;
}

export interface FooterProps {
  className?: string;
}

export interface NavItem {
  name: string;
  href: string;
  current?: boolean;
  children?: Array<{ name: string; href: string; description?: string }>;
}
