import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ContainerSize = "sm" | "md" | "lg" | "full";

const sizeStyles: Record<ContainerSize, string> = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  full: "max-w-none",
};

export interface ContainerProps {
  /** Width of the content column. Defaults to `md` (max-w-5xl). */
  size?: ContainerSize;
  /** Semantic element to render, e.g. "section", "main" or "header". */
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Centres content and applies the shared horizontal page padding. */
export function Container({
  size = "md",
  as: Component = "div",
  className,
  children,
}: ContainerProps) {
  return (
    <Component className={cn("mx-auto w-full px-5 sm:px-8", sizeStyles[size], className)}>
      {children}
    </Component>
  );
}
