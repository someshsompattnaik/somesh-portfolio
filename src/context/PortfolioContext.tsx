import { useState, type ReactNode } from 'react';
import { defaultPortfolioData, type PortfolioData } from '../data/portfolio';
import { PortfolioContext } from './usePortfolio';

const DRAFT_STORAGE_KEY = 'somesh_portfolio_draft_v1';

function loadInitialPortfolio(): { data: PortfolioData; hasDraft: boolean } {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return { data: defaultPortfolioData, hasDraft: false };
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    if (parsed && parsed.profile && Array.isArray(parsed.projects)) {
      return {
        data: {
          ...defaultPortfolioData,
          ...parsed,
          profile: { ...defaultPortfolioData.profile, ...parsed.profile },
        },
        hasDraft: true,
      };
    }
  } catch {
    // Ignore corrupted localStorage draft
  }
  return { data: defaultPortfolioData, hasDraft: false };
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(loadInitialPortfolio);
  const [data, setData] = useState<PortfolioData>(initial.data);
  const [hasDraft, setHasDraft] = useState<boolean>(initial.hasDraft);

  const updateData = (next: PortfolioData) => {
    setData(next);
    setHasDraft(true);
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const resetDraft = () => {
    setData(defaultPortfolioData);
    setHasDraft(false);
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <PortfolioContext.Provider value={{ data, hasDraft, updateData, resetDraft }}>
      {children}
    </PortfolioContext.Provider>
  );
}
