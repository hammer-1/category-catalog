import Image from 'next/image';
import Link from 'next/link';
import Divider from '@mui/material/Divider';
import { CatalogItem } from '@/types/catalog';
import { formatCategoryForUrl } from '@/utils/slug';
import styles from './ItemDetails.module.css';

interface ItemDetailsProps {
  item: CatalogItem;
}

/**
 * Full item detail view component.
 * Server Component — renders all item properties dynamically.
 * No fields are hardcoded; everything comes from itemprops.
 * Uses MUI Chip + Divider for polished presentation.
 */
export default function ItemDetails({ item }: ItemDetailsProps) {
  const categoryUrl = formatCategoryForUrl(item.category);

  return (
    <article className={styles.container}>
      {/* Breadcrumb */}
      <nav className={styles.breadcrumb} aria-label='Breadcrumb'>
        <Link href='/' className={styles.breadcrumbLink}>
          Home
        </Link>
        <span className={styles.breadcrumbSep}>›</span>
        <Link href={`/${categoryUrl}`} className={styles.breadcrumbLink}>
          {item.category}
        </Link>
        <span className={styles.breadcrumbSep}>›</span>
        <span className={styles.breadcrumbCurrent}>{item.itemname}</span>
      </nav>

      <div className={styles.layout}>
        {/* Image Section */}
        <div className={styles.imageSection}>
          <div className={styles.imageWrapper}>
            <Image
              src={item.image}
              alt={`${item.itemname} — ${item.category}`}
              fill
              sizes='(max-width: 768px) 100vw, 50vw'
              priority
              className={styles.image}
            />
          </div>
        </div>

        {/* Info Section */}
        <div className={styles.infoSection}>
          <h1 className={styles.title}>{item.itemname}</h1>

          {/* Dynamic Properties */}
          <div className={styles.propsSection}>
            <h2 className={styles.propsTitle}>Specifications</h2>
            <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mb: 1 }} />
            <dl className={styles.propsList}>
              {item.itemprops.map((prop) => (
                <div key={prop.label} className={styles.propRow}>
                  <dt className={styles.propLabel}>{prop.label}</dt>
                  <dd className={styles.propValue}>{prop.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Back Button */}
          <div className={styles.actions}>
            <Link href={`/${categoryUrl}`} className={styles.backButton}>
              ← Browse all {item.category}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
