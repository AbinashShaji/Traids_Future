"use client";

import * as React from "react";

interface PreloaderContextValue {
  /** True once the 4-stage silver curtain slides off and the blank hero sequence begins */
  heroReady: boolean;
  setHeroReady: React.Dispatch<React.SetStateAction<boolean>>;
  /** True mid-Headline-1 so Navigation logo & links begin entering cleanly */
  navLinksReady: boolean;
  setNavLinksReady: React.Dispatch<React.SetStateAction<boolean>>;
  /** True mid-Headline-2 so Navigation CTA & mobile menu finish settling */
  navCtaReady: boolean;
  setNavCtaReady: React.Dispatch<React.SetStateAction<boolean>>;
  /** True once all 3 hero headlines, Navigation, paragraph & CTAs have settled */
  sequenceComplete: boolean;
  setSequenceComplete: React.Dispatch<React.SetStateAction<boolean>>;
}

const PreloaderContext = React.createContext<PreloaderContextValue>({
  heroReady: true,
  setHeroReady: () => {},
  navLinksReady: true,
  setNavLinksReady: () => {},
  navCtaReady: true,
  setNavCtaReady: () => {},
  sequenceComplete: true,
  setSequenceComplete: () => {},
});

export const PreloaderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [heroReady, setHeroReady] = React.useState(false);
  const [navLinksReady, setNavLinksReady] = React.useState(false);
  const [navCtaReady, setNavCtaReady] = React.useState(false);
  const [sequenceComplete, setSequenceComplete] = React.useState(false);

  const value = React.useMemo(
    () => ({
      heroReady,
      setHeroReady,
      navLinksReady,
      setNavLinksReady,
      navCtaReady,
      setNavCtaReady,
      sequenceComplete,
      setSequenceComplete,
    }),
    [heroReady, navLinksReady, navCtaReady, sequenceComplete]
  );

  return <PreloaderContext.Provider value={value}>{children}</PreloaderContext.Provider>;
};

export const usePreloader = () => React.useContext(PreloaderContext);
