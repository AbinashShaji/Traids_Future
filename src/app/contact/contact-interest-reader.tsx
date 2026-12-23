"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";

interface ContactInterestReaderProps {
  onInterestChange: (interest: string | null) => void;
}

/**
 * Isolated client leaf reading `?interest=` so `/contact` does not bail out
 * to a Suspense skeleton during static HTML prerendering.
 */
export function ContactInterestReader({
  onInterestChange,
}: ContactInterestReaderProps) {
  const searchParams = useSearchParams();
  const interest = searchParams.get("interest");

  React.useEffect(() => {
    onInterestChange(interest);
  }, [interest, onInterestChange]);

  return null;
}
