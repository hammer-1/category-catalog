import { catalogService } from '@/services';
import { formatCategoryForDisplay } from '@/utils/slug';
import ProductCard from '@/shared/components/ProductCard/ProductCard';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Chip from '@mui/material/Chip';
import styles from './CategoryPage.module.css';

interface CategoryPageTemplateProps {
  category: string;
}

export default function CategoryPageTemplate({ category }: CategoryPageTemplateProps) {
  const items = catalogService.getItemsByCategory(category);
  const displayName = formatCategoryForDisplay(category);

  if (items.length === 0) {
    notFound();
  }

  return (
    <div className={styles.page}>
      {/* Breadcrumb */}
      <nav className={styles.breadcrumb} aria-label='Breadcrumb'>
        <Link href='/' className={styles.breadcrumbLink}>
          Home
        </Link>
        <span className={styles.breadcrumbSep}>›</span>
        <span className={styles.breadcrumbCurrent}>{displayName}</span>
      </nav>

      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>{displayName}</h1>
        <Chip
          label={`${items.length} product${items.length !== 1 ? 's' : ''}`}
          size='small'
          sx={{
            bgcolor: 'rgba(124, 92, 252, 0.1)',
            color: '#a78bfa',
            fontWeight: 700,
            fontSize: '0.75rem',
            border: '1px solid rgba(124, 92, 252, 0.2)',
          }}
        />
      </div>

      {/* Item Grid */}
      <div className={styles.grid}>
        {items.map((item) => (
          <ProductCard key={item.itemname} item={item} showCategory={false} />
        ))}
      </div>

      {/* Back */}
      <div className={styles.backWrapper}>
        <Link href='/' className={styles.backLink}>
          ← Back to catalog
        </Link>
      </div>
    </div>
  );
}
