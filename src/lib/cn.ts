/**
 * Tiny class-name joiner. No dependency needed for this template, and it keeps
 * `className` overrides readable in the UI components.
 *
 * cn("px-4", isLarge && "px-6", undefined) -> "px-4 px-6"
 */
export type ClassValue = string | false | null | undefined;

export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
