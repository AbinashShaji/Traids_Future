"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { INSIGHT_CATEGORIES } from "@/mock/articles";

interface InsightsCategorySyncProps {
  onCategoryChange: (category: string | null) => void;
}

/**
 * Isolated client leaf syncing `?category=` into Insights state so `/insights`
 * prerenders its full masthead, H1, and article index in static HTML.
 */
export function InsightsCategorySync({
  onCategoryChange,
}: InsightsCategorySyncProps) {
  const searchParams = useSearchParams();
  const paramCat = searchParams.get("category");

  const validCategory =
    paramCat &&
    INSIGHT_CATEGORIES.includes(paramCat as (typeof INSIGHT_CATEGORIES)[number])
      ? paramCat
      : null;

  React.useEffect(() => {
    onCategoryChange(validCategory);
  }, [validCategory, onCategoryChange]);

  return null;
}
