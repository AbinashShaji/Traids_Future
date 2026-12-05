"use client";

import * as React from "react";

const ReversibleRevealContext = React.createContext(false);

export const ReversibleRevealProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <ReversibleRevealContext.Provider value={true}>
    {children}
  </ReversibleRevealContext.Provider>
);

export function useIsReversibleManaged(): boolean {
  return React.useContext(ReversibleRevealContext);
}
