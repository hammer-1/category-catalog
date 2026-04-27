import Skeleton from '@mui/material/Skeleton';
import styles from './loading.module.css';

/**
 * Category page loading skeleton.
 * Shows shimmer placeholders while the category page streams.
 */
export default function CategoryLoading() {
  return (
    <div className={styles.page}>
      {/* Breadcrumb Skeleton */}
      <div className={styles.breadcrumbSkeleton}>
        <Skeleton
          variant="rounded"
          width={200}
          height={16}
          sx={{ bgcolor: 'rgba(255,255,255,0.06)' }}
        />
      </div>

      {/* Header Skeleton */}
      <div className={styles.headerSkeleton}>
        <Skeleton
          variant="rounded"
          width={56}
          height={56}
          sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: '16px', mb: 2 }}
        />
        <Skeleton
          variant="rounded"
          width={240}
          height={36}
          sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: '12px', mb: 1 }}
        />
        <Skeleton
          variant="rounded"
          width={340}
          height={18}
          sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: '8px' }}
        />
      </div>

      {/* Card Grid Skeleton */}
      <div className={styles.grid}>
        {Array.from({ length: 8 }).map((_, i) => (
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
              <div className={styles.chipRow}>
                <Skeleton
                  variant="rounded"
                  width={60}
                  height={24}
                  sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: '8px' }}
                />
                <Skeleton
                  variant="rounded"
                  width={80}
                  height={24}
                  sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: '8px' }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
