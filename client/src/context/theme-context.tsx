import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light" | "system";

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
}

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDarkMode: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "portfolio4.theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(
    () => { try { const saved = localStorage.getItem(storageKey); return saved === "dark" || saved === "light" || saved === "system" ? saved : defaultTheme; } catch { return defaultTheme; } }
  );
  
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  useEffect(() => {
    const root = window.document.documentElement;
    
    // Remove existing class
    root.classList.remove("light", "dark");
    
    // Determine if should be dark mode
    let darkMode = false;
    
    if (theme === "system") {
      darkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
    } else {
      darkMode = theme === "dark";
    }
    
    // Apply the dark class if in dark mode
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.add("light");
    }
    
    setIsDarkMode(darkMode);
    
    // Store to local storage
    try { localStorage.setItem(storageKey, theme); } catch { /* Theme still works for this visit. */ }
  }, [theme, storageKey]);

  const value = {
    theme,
    setTheme,
    isDarkMode,
  };

  return (
    <ThemeContext.Provider {...props} value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  
  return context;
};
