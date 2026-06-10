'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { themes } from '../data/portfolio';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [activeTheme, setActiveTheme] = useState(themes[0]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', activeTheme.accent);
    root.style.setProperty('--accent-light', activeTheme.accentLight);
    root.style.setProperty('--accent-dark', activeTheme.accentDark);
    root.style.setProperty('--accent-rgb', activeTheme.rgb);
    root.style.setProperty('--accent-glow', `rgba(${activeTheme.rgb}, 0.4)`);
    root.style.setProperty('--border', `rgba(${activeTheme.rgb}, 0.2)`);
  }, [activeTheme]);

  return (
    <ThemeContext.Provider value={{ activeTheme, setActiveTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
