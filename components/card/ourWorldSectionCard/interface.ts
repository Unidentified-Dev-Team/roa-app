import { ReactNode } from "react";

export interface OurWorldSectionCardProps {
  title: string;
  description: string;
  children: ReactNode;
  isSelected: boolean;
}
