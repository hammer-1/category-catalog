import Link from 'next/link';
import Button from '@mui/material/Button';
import HomeIcon from '@mui/icons-material/Home';
import styles from './not-found.module.css';

/**
 * Global 404 page — shown when no route matches.
 * Uses MUI Button for a polished CTA.
 */
export default function NotFound() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <span className={styles.errorCode}>404</span>
        <h1 className={styles.title}>Page Not Found</h1>
        <p className={styles.description}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Check the URL or head back to the catalog.
        </p>
        <Link href="/" passHref legacyBehavior>
          <Button
            variant="contained"
            startIcon={<HomeIcon />}
            component="a"
            sx={{
              mt: 2,
              px: 4,
              py: 1.5,
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '0.9rem',
              textTransform: 'none',
              background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
              '&:hover': {
                background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
              },
            }}
          >
            Back to Catalog
          </Button>
        </Link>
      </div>
    </div>
  );
}
