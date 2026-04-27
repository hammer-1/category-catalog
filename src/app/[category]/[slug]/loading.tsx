import Skeleton from '@mui/material/Skeleton';
import styles from './loading.module.css';

/**
 * Item detail page loading skeleton.
 * Shows shimmer placeholders mirroring the two-column layout.
 */
export default function ItemLoading() {
  return (
    <div className={styles.page}>
      {/* Breadcrumb Skeleton */}
      <Skeleton
        variant="rounded"
        width={280}
        height={16}
        sx={{ bgcolor: 'rgba(255,255,255,0.06)', mb: 4 }}
      />

      <div className={styles.layout}>
        {/* Image Skeleton */}
        <Skeleton
          variant="rounded"
          width="100%"
          height={400}
          sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: '20px' }}
        />

        {/* Info Skeleton */}
        <div className={styles.info}>
          <Skeleton
            variant="rounded"
            width={100}
            height={28}
            sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: '24px', mb: 2 }}
          />
          <Skeleton
            variant="rounded"
            width="70%"
            height={36}
            sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: '12px', mb: 4 }}
          />

          {/* Props Skeleton */}
          <div className={styles.propsBox}>
            <Skeleton
              variant="rounded"
              width={120}
              height={16}
              sx={{ bgcolor: 'rgba(255,255,255,0.06)', mb: 3 }}
            />
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className={styles.propRow}>
                <Skeleton
                  variant="rounded"
                  width="30%"
                  height={16}
                  sx={{ bgcolor: 'rgba(255,255,255,0.06)' }}
                />
                <Skeleton
                  variant="rounded"
                  width="40%"
                  height={16}
                  sx={{ bgcolor: 'rgba(255,255,255,0.06)' }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
