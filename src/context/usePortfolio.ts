import { createContext, useContext } from 'react';
import { defaultPortfolioData, type PortfolioData } from '../data/portfolio';

export interface PortfolioContextValue {
  data: PortfolioData;
  hasDraft: boolean;
  updateData: (next: PortfolioData) => void;
  resetDraft: () => void;
}

export const PortfolioContext = createContext<PortfolioContextValue>({
  data: defaultPortfolioData,
  hasDraft: false,
  updateData: () => {},
  resetDraft: () => {},
});

export function usePortfolio() {
  return useContext(PortfolioContext);
}
