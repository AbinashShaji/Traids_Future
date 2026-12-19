/**
 * FILE: src/components/form-textarea.tsx
 *
 * WHAT THIS DOES:
 * A multi-line text input field (for messages, project briefs, and long text).
 *
 * WHERE IT IS USED:
 * - Consultation booking form on the Contact page (`src/app/contact/contact-page-content.tsx`).
 *
 * HOW IT WORKS:
 * 1. Automatically links the `<label>` to the `<textarea>` using `useId()`.
 * 2. Allows vertical resizing (`resize-y`) so visitors can expand the box if needed.
 * 3. Shows red borders and error messages when validation fails.
 * 4. Integrates with React Hook Form via `React.forwardRef`.
 *
 * BEGINNER TIP:
 * Use `<FormTextarea>` when you expect the user to write more than a single sentence!
 */

import * as React from "react";
import { cn } from "../utils/cn";

export interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** The field label shown above the textarea (e.g. "Project Details") */
  label: string;
  /** Error message text displayed in red if validation fails */
  error?: string;
  /** Optional helpful hint text shown below the textarea */
  helperText?: string;
}

export const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ className, label, error, helperText, id, rows = 4, ...props }, ref) => {
    const generatedId = React.useId();
    const textareaId = id || generatedId;

    return (
      <div className="flex flex-col gap-2 w-full">
        <label
          htmlFor={textareaId}
          className="font-sans text-xs font-semibold uppercase tracking-widest text-[#d4d4d8]"
        >
          {label}
        </label>
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          className={cn(
            "w-full px-4 py-3.5 bg-[#000000] border rounded-xl font-sans text-base md:text-sm text-white placeholder:text-[#71717a] transition-all duration-200 focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#064BFF]/45 resize-y tf-dark-surface-autofill",
            error
              ? "border-[#00B7FF] focus:border-[#00B7FF] focus:ring-[#00B7FF]/45"
              : "border-white/[0.12]",
            className
          )}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined}
          {...props}
        />
        {helperText && !error && (
          <span id={`${textareaId}-helper`} className="font-sans text-xs text-[#a1a1aa]">
            {helperText}
          </span>
        )}
        {error && (
          <span id={`${textareaId}-error`} className="font-sans text-xs font-medium text-[#00B7FF]">
            {error}
          </span>
        )}
      </div>
    );
  }
);

FormTextarea.displayName = "FormTextarea";
