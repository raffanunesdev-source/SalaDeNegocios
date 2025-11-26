import { ReactNode } from 'react';

export interface SectionProps {
  className?: string;
  id?: string;
}

export interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  onClick?: () => void;
  className?: string;
  href?: string;
}

export interface CardProps {
  icon?: ReactNode;
  title: string;
  description: string;
  className?: string;
}