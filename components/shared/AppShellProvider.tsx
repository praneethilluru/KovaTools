"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CommandPalette } from "@/components/landing/CommandPalette";

interface AppShellContextValue {
  openCommandPalette: () => void;
  favorites: string[];
  toggleFavorite: (slug: string) => void;
  reorderFavorites: (slugs: string[]) => void;
}

const AppShellContext = createContext<AppShellContextValue>({
  openCommandPalette: () => {},
  favorites: [],
  toggleFavorite: () => {},
  reorderFavorites: () => {},
});

const FAVORITES_KEY = "kovatools:favorites:v1";

export function AppShellProvider({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setFavorites(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const persistFavorites = (next: string[]) => {
    setFavorites(next);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const toggleFavorite = (slug: string) => {
    const exists = favorites.includes(slug);
    const next = exists
      ? favorites.filter((s) => s !== slug)
      : [...favorites, slug];
    persistFavorites(next);
  };

  const reorderFavorites = (slugs: string[]) => {
    persistFavorites(slugs);
  };

  return (
    <AppShellContext.Provider
      value={{
        openCommandPalette: () => setPaletteOpen(true),
        favorites,
        toggleFavorite,
        reorderFavorites,
      }}
    >
      {children}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        favorites={favorites}
      />
    </AppShellContext.Provider>
  );
}

export function useAppShell() {
  return useContext(AppShellContext);
}
