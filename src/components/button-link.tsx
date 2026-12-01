/**
 * FILE: src/components/button-link.tsx
 *
 * Distinctive Liquid Glass Navigation Button primitive for Triads Future.
 */

import * as React from "react";
import Link, { type LinkProps } from "next/link";
import { getButtonClassNames, type ButtonSize, type ButtonVariant } from "./button-variants";

export interface ButtonLinkProps
  extends LinkProps,
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  className?: string;
}

export const ButtonLink: React.FC<ButtonLinkProps> = ({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) => {
  return (
    <Link
      href={href}
      className={getButtonClassNames({ variant, size, className })}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>
    </Link>
  );
};

ButtonLink.displayName = "ButtonLink";
