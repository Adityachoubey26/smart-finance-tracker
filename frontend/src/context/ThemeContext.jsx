import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('app-theme') || 'midnight');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('app-theme', theme);
  }, [theme]);

  const themes = [
    { id: 'midnight', name: 'Midnight Black', color: '#10b981' },
    { id: 'ocean', name: 'Ocean Blue', color: '#38bdf8' },
    { id: 'neon', name: 'Purple Neon', color: '#a855f7' },
    { id: 'glass', name: 'Glass Theme', color: '#ffffff' },
    { id: 'minimal', name: 'Minimal White', color: '#000000' },
    { id: 'emerald', name: 'Emerald Finance', color: '#059669' }
  ];

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};
