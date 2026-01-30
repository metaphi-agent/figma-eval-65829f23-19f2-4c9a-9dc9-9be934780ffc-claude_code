import { createContext, useContext, useState, ReactNode } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  colors: {
    background: string;
    card: string;
    cardBorder: string;
    text: string;
    textSecondary: string;
    grid: string;
  };
  chartColors: string[];
}

const darkColors = {
  background: '#191C27',
  card: '#393D52',
  cardBorder: '#4A4E63',
  text: '#FFFFFF',
  textSecondary: '#9CA3AF',
  grid: '#2D3142',
};

const lightColors = {
  background: '#F0F0F4',
  card: '#FFFFFF',
  cardBorder: '#E5E7EB',
  text: '#1F2937',
  textSecondary: '#6B7280',
  grid: '#E5E7EB',
};

const chartColors = ['#7B9BEB', '#8CD790', '#F5A623', '#A78BFA', '#67E8F9', '#F472B6', '#FCD34D', '#EF4444'];

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const colors = theme === 'dark' ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors, chartColors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
