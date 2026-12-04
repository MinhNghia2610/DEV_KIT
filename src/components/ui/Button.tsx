import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

/** Styles shared by every button-like element. */
const baseStyles =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover shadow-glow",
  secondary:
    "border border-border bg-card text-foreground hover:border-primary/50 hover:bg-surface",
  outline: "border border-primary/60 text-primary hover:bg-primary/10",
  ghost: "text-secondary hover:bg-surface hover:text-foreground",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

interface ButtonBaseProps {
  /** Visual style. Defaults to the primary brand button. */
  variant?: ButtonVariant;
  /** Control height and padding. */
  size?: ButtonSize;
  /** Optional Lucide icon rendered before the label. */
  leadingIcon?: LucideIcon;
  /** Optional Lucide icon rendered after the label. */
  trailingIcon?: LucideIcon;
  /** Extra Tailwind classes, merged after the defaults. */
  className?: string;
  children: ReactNode;
}

export type ButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

/** Accessible `<button>`. Defaults to `type="button"` so it never submits a form by accident. */
export function Button({
  variant = "primary",
  size = "md",
  leadingIcon: LeadingIcon,
  trailingIcon: TrailingIcon,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...rest}
    >
      {LeadingIcon ? <LeadingIcon className="h-4 w-4" aria-hidden="true" /> : null}
      {children}
      {TrailingIcon ? <TrailingIcon className="h-4 w-4" aria-hidden="true" /> : null}
    </button>
  );
}

export type ButtonLinkProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    /** Destination. External URLs automatically get a safe rel value. */
    href: string;
  };

/** Same visual language as `Button`, rendered as an `<a>` for navigation. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  leadingIcon: LeadingIcon,
  trailingIcon: TrailingIcon,
  className,
  children,
  href,
  ...rest
}: ButtonLinkProps) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...rest}
    >
      {LeadingIcon ? <LeadingIcon className="h-4 w-4" aria-hidden="true" /> : null}
      {children}
      {TrailingIcon ? <TrailingIcon className="h-4 w-4" aria-hidden="true" /> : null}
    </a>
  );
}
