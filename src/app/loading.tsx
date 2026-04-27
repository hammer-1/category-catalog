import Skeleton from '@mui/material/Skeleton';
import styles from './loading.module.css';

/**
 * Home page loading skeleton.
 * Shown while the home page Server Component is streaming.
 * Uses MUI Skeleton for premium shimmer effects.
 */
export default function HomeLoading() {
  return (
    <div className={styles.page}>
      {/* Hero Skeleton */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <Skeleton
            variant="rounded"
            width={180}
            height={36}
            sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: '24px', mx: 'auto', mb: 2 }}
          />
          <Skeleton
            variant="rounded"
            width="60%"
            height={48}
            sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: '12px', mx: 'auto', mb: 2 }}
          />
          <Skeleton
            variant="rounded"
            width="40%"
            height={20}
            sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: '8px', mx: 'auto' }}
          />
        </div>

        {/* Stats Skeleton */}
        <div className={styles.stats}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton
              key={i}
              variant="rounded"
              width={120}
              height={72}
              sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: '16px' }}
            />
          ))}
        </div>
      </section>

      {/* Tab Bar Skeleton */}
      <section className={styles.catalog}>
        <Skeleton
          variant="rounded"
          width="100%"
          height={56}
          sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: '16px', mb: 4 }}
        />

        {/* Card Grid Skeleton */}
        <div className={styles.grid}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={styles.cardSkeleton}>
              <Skeleton
                variant="rounded"
                width="100%"
                height={200}
                sx={{ bgcolor: 'rgba(255,255,255,0.06)' }}
              />
              <div className={styles.cardContent}>
                <Skeleton
                  variant="rounded"
                  width="80%"
                  height={20}
                  sx={{ bgcolor: 'rgba(255,255,255,0.06)', mb: 1 }}
                />
                <Skeleton
                  variant="rounded"
                  width="50%"
                  height={14}
                  sx={{ bgcolor: 'rgba(255,255,255,0.06)' }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
