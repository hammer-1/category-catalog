'use client';

import Link from 'next/link';
import IconButton from '@mui/material/IconButton';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useThemeMode } from '@/shared/components/ThemeRegistry/ThemeContext';
import styles from './Header.module.css';

export default function Header() {
  const { mode, toggleTheme } = useThemeMode();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href='/' className={styles.logo}>
          <span className={styles.logoIcon}>🔷</span>
          <span className={styles.logoText}>CatalogX</span>
        </Link>
        <IconButton
          onClick={toggleTheme}
          aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
          sx={{ color: 'var(--text-secondary)' }}
        >
          {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
      </div>
    </header>
  );
}
