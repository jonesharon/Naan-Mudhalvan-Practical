import { createContext, useContext, useEffect } from "react";
import { ThemeSettings } from "@/pages/Index";

interface ThemeContextType {
  settings: ThemeSettings;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
  settings: ThemeSettings;
}

export const ThemeProvider = ({ children, settings }: ThemeProviderProps) => {
  useEffect(() => {
    // Apply theme CSS variables to root
    const root = document.documentElement;
    
    // Convert hex to HSL for primary color
    const hexToHsl = (hex: string) => {
      const r = parseInt(hex.slice(1, 3), 16) / 255;
      const g = parseInt(hex.slice(3, 5), 16) / 255;
      const b = parseInt(hex.slice(5, 7), 16) / 255;

      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      let h = 0;
      let s = 0;
      const l = (max + min) / 2;

      if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
          case r: h = (g - b) / d + (g < b ? 6 : 0); break;
          case g: h = (b - r) / d + 2; break;
          case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
      }

      return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
    };

    const primaryHsl = hexToHsl(settings.primaryColor);
    const buttonHsl = hexToHsl(settings.buttonColor);

    root.style.setProperty('--theme-primary', primaryHsl);
    root.style.setProperty('--theme-button', buttonHsl);
    root.style.setProperty('--theme-font-family', settings.fontFamily);
    root.style.setProperty('--theme-title-size', `${settings.titleFontSize}px`);

    // Toggle dark mode
    if (settings.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  return (
    <ThemeContext.Provider value={{ settings }}>
      {children}
    </ThemeContext.Provider>
  );
};