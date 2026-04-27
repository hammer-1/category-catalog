import Link from 'next/link';
import Button from '@mui/material/Button';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import styles from './not-found.module.css';

export default function CategoryNotFound() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <span className={styles.errorCode}>404</span>
        <h1 className={styles.title}>Category Not Found</h1>
        <p className={styles.description}>
          We couldn&apos;t find the category you&apos;re looking for. It may have been removed or the URL might be
          incorrect.
        </p>
        <Link href='/' passHref legacyBehavior>
          <Button
            variant='contained'
            startIcon={<ArrowBackIcon />}
            component='a'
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
            Browse All Categories
          </Button>
        </Link>
      </div>
    </div>
  );
}
