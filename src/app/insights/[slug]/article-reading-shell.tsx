"use client";

import * as React from "react";
import { useArticleReadingMotion } from "../../../hooks/use-insights-motion";

export function ArticleReadingShell({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  useArticleReadingMotion(ref);
  return (
    <div ref={ref} className="w-full flex flex-col">
      {children}
    </div>
  );
}
