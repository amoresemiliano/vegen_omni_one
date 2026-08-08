import React, { createContext, useContext, useState } from 'react';

export type ProductTier = 'lite' | 'pro';
export type UXDepthMode = 'simple' | 'advanced';

export interface FeatureAccessConfig {
  commandCenter: 'both' | 'pro';
  basicSocial: 'both' | 'pro';
  basicContent: 'both' | 'pro';
  presenceMap: 'both' | 'pro';
  advancedAIVisibility: 'both' | 'pro';
  promptIntelligence: 'both' | 'pro';
  citationIntelligence: 'both' | 'pro';
  competitorAdvanced: 'both' | 'pro';
  advancedAnalytics: 'both' | 'pro';
  vegenAgentAutoExecution: 'both' | 'pro';
}

export const featureAccessMap: FeatureAccessConfig = {
  commandCenter: 'both',
  basicSocial: 'both',
  basicContent: 'both',
  presenceMap: 'both',
  advancedAIVisibility: 'pro',
  promptIntelligence: 'pro',
  citationIntelligence: 'pro',
  competitorAdvanced: 'pro',
  advancedAnalytics: 'pro',
  vegenAgentAutoExecution: 'pro',
};

interface UXDepthContextType {
  activeTier: ProductTier;
  uxDepth: UXDepthMode;
  setUxDepth: (depth: UXDepthMode) => void;
  toggleUxDepth: () => void;
  isAdvanced: boolean;
}

const UXDepthContext = createContext<UXDepthContextType | undefined>(undefined);

export const UXDepthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTier] = useState<ProductTier>('pro'); // Currently building full PRO capabilities
  const [uxDepth, setUxDepth] = useState<UXDepthMode>('simple'); // Default for everyone: Simple View

  const toggleUxDepth = () => {
    setUxDepth((prev) => (prev === 'simple' ? 'advanced' : 'simple'));
  };

  return (
    <UXDepthContext.Provider
      value={{
        activeTier,
        uxDepth,
        setUxDepth,
        toggleUxDepth,
        isAdvanced: uxDepth === 'advanced',
      }}
    >
      {children}
    </UXDepthContext.Provider>
  );
};

export const useUXDepth = () => {
  const context = useContext(UXDepthContext);
  if (!context) {
    // Fallback if used outside provider
    return {
      activeTier: 'pro' as ProductTier,
      uxDepth: 'simple' as UXDepthMode,
      setUxDepth: () => {},
      toggleUxDepth: () => {},
      isAdvanced: false,
    };
  }
  return context;
};
