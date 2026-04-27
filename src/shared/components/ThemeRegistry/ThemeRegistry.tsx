'use client';

import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';
import { ReactNode, useMemo } from 'react';
import { ThemeModeProvider, useThemeMode } from './ThemeContext';

const sharedTypography = {
  fontFamily: '"Golos Text", system-ui, -apple-system, sans-serif',
  h1: { fontWeight: 800, letterSpacing: '-0.03em' },
  h2: { fontWeight: 700, letterSpacing: '-0.02em' },
  h3: { fontWeight: 700 },
};

const sharedComponents = {
  MuiCssBaseline: {
    styleOverrides: { body: { backgroundColor: 'transparent' } },
  },
  MuiChip: {
    styleOverrides: { root: { fontWeight: 600, fontSize: '0.78rem' } },
  },
  MuiBreadcrumbs: {
    styleOverrides: { separator: { color: '#6b6b80' } },
  },
};

function buildTheme(mode: 'dark' | 'light') {
  return createTheme({
    palette: {
      mode,
      primary: { main: '#8b5cf6', light: '#a78bfa', dark: '#6d28d9' },
      secondary: { main: '#6366f1' },
      background: mode === 'dark' ? { default: '#0a0a0f', paper: '#12121a' } : { default: '#f5f5f9', paper: '#ffffff' },
      text:
        mode === 'dark' ? { primary: '#f0f0f5', secondary: '#a0a0b8' } : { primary: '#1a1a2e', secondary: '#5a5a72' },
    },
    typography: sharedTypography,
    shape: { borderRadius: 12 },
    components: sharedComponents,
  });
}

function MuiThemeWrapper({ children }: { children: ReactNode }) {
  const { mode } = useThemeMode();
  const theme = useMemo(() => buildTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      {children}
    </ThemeProvider>
  );
}

interface ThemeRegistryProps {
  children: ReactNode;
}

export default function ThemeRegistry({ children }: ThemeRegistryProps) {
  return (
    <ThemeModeProvider>
      <MuiThemeWrapper>{children}</MuiThemeWrapper>
    </ThemeModeProvider>
  );
}
