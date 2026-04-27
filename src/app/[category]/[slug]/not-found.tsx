import Link from 'next/link';
import Button from '@mui/material/Button';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import styles from './not-found.module.css';

/**
 * Item-level not-found page.
 * Shown when a slug doesn't match any item within the category.
 */
export default function ItemNotFound() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <span className={styles.errorCode}>404</span>
        <h1 className={styles.title}>Product Not Found</h1>
        <p className={styles.description}>
          The product you&apos;re looking for doesn&apos;t exist in our catalog.
          It may have been removed or the URL might be incorrect.
        </p>
        <Link href="/" passHref legacyBehavior>
          <Button
            variant="contained"
            startIcon={<SearchOffIcon />}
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
            Explore Catalog
          </Button>
        </Link>
      </div>
    </div>
  );
}
