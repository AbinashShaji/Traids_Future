/**
 * FILE: src/components/button.tsx
 *
 * Distinctive Liquid Glass Button primitive for Triads Future.
 */

import * as React from "react";
import { getButtonClassNames, type ButtonSize, type ButtonVariant } from "./button-variants";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={getButtonClassNames({ variant, size, className })}
        {...props}
      >
        <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>
      </button>
    );
  }
);

Button.displayName = "Button";
