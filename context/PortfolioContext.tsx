"use client";

import React, { createContext, useContext, useReducer, useEffect, useCallback, ReactNode } from "react";
import { portfolioData, PortfolioData } from "@/data/portfolioData";

const STORAGE_KEY = "portfolio_state";

interface UserSettings {
  bookmarkedProjects: string[];
  contactDraft: string;
  theme: "light" | "dark" | "system";
}

interface PortfolioState {
  data: PortfolioData;
  settings: UserSettings;
  isHydrated: boolean;
}

type PortfolioAction =
  | { type: "HYDRATE"; payload: Partial<PortfolioState> }
  | { type: "TOGGLE_BOOKMARK"; payload: string }
  | { type: "UPDATE_CONTACT_DRAFT"; payload: string }
  | { type: "SET_THEME"; payload: "light" | "dark" | "system" };

const defaultSettings: UserSettings = {
  bookmarkedProjects: [],
  contactDraft: "",
  theme: "system",
};

function loadFromStorage(): Partial<PortfolioState> {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        settings: { ...defaultSettings, ...parsed.settings },
      };
    }
  } catch {
    // ignore parse errors
  }
  return {};
}

function saveToStorage(state: PortfolioState) {
  if (typeof window === "undefined") return;
  try {
    const { settings } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ settings }));
  } catch {
    // ignore storage errors
  }
}

function reducer(state: PortfolioState, action: PortfolioAction): PortfolioState {
  switch (action.type) {
    case "HYDRATE":
      return { ...state, ...action.payload, isHydrated: true };
    case "TOGGLE_BOOKMARK": {
      const { bookmarkedProjects } = state.settings;
      const exists = bookmarkedProjects.includes(action.payload);
      const updated = exists
        ? bookmarkedProjects.filter((id) => id !== action.payload)
        : [...bookmarkedProjects, action.payload];
      const newSettings = { ...state.settings, bookmarkedProjects: updated };
      return { ...state, settings: newSettings };
    }
    case "UPDATE_CONTACT_DRAFT":
      return { ...state, settings: { ...state.settings, contactDraft: action.payload } };
    case "SET_THEME":
      return { ...state, settings: { ...state.settings, theme: action.payload } };
    default:
      return state;
  }
}

const initialState: PortfolioState = {
  data: portfolioData,
  settings: defaultSettings,
  isHydrated: false,
};

const PortfolioContext = createContext<{
  state: PortfolioState;
  dispatch: React.Dispatch<PortfolioAction>;
  isBookmarked: (projectId: string) => boolean;
} | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const stored = loadFromStorage();
    dispatch({ type: "HYDRATE", payload: stored });
  }, []);

  useEffect(() => {
    if (state.isHydrated) {
      saveToStorage(state);
    }
  }, [state.settings, state.isHydrated]);

  const isBookmarked = useCallback(
    (projectId: string) => state.settings.bookmarkedProjects.includes(projectId),
    [state.settings.bookmarkedProjects]
  );

  return (
    <PortfolioContext.Provider value={{ state, dispatch, isBookmarked }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
}
