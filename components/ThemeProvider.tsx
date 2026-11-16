'use client';

import React, { createContext, useContext } from 'react';

interface ThemeContextType { theme: 'light'; setTheme: (theme: 'light') => void; }
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    // CodeLens uses a single light theme for a consistent, readable interface.
    return <ThemeContext.Provider value={{ theme: 'light', setTheme: () => undefined }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useTheme must be used within a ThemeProvider');
    return context;
};
