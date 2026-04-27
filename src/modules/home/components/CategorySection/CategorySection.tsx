import Link from 'next/link';
import { CatalogItem } from '@/types/catalog';
import { formatCategoryForUrl } from '@/utils/slug';
import ProductCard from '@/shared/components/ProductCard/ProductCard';
import Chip from '@mui/material/Chip';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import TwoWheelerIcon from '@mui/icons-material/TwoWheeler';
import CategoryIcon from '@mui/icons-material/Category';
import { type SvgIconProps } from '@mui/material/SvgIcon';
import styles from './CategorySection.module.css';

/** Maps known category names to MUI icons */
const categoryIcons: Record<string, React.ComponentType<SvgIconProps>> = {
  Cars: DirectionsCarIcon,
  Phones: PhoneIphoneIcon,
  Computers: LaptopMacIcon,
  Bikes: TwoWheelerIcon,
};

function getCategoryIcon(category: string): React.ComponentType<SvgIconProps> {
  return categoryIcons[category] || CategoryIcon;
}

interface CategorySectionProps {
  category: string;
  items: CatalogItem[];
  previewLimit?: number;
}

/**
 * Displays a single category section with a header and item grid.
 * Server Component — no client JS needed.
 *
 * Shows category name, item count badge, and a preview of items.
 * If more items exist than the preview limit, shows a "View all" link.
 */
export default function CategorySection({ category, items, previewLimit = 4 }: CategorySectionProps) {
  const displayItems = items.slice(0, previewLimit);
  const hasMore = items.length > previewLimit;
  const categoryUrl = formatCategoryForUrl(category);
  const IconComponent = getCategoryIcon(category);

  return (
    <section className={styles.section} aria-label={`${category} category`}>
      {/* Section Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.icon}>
            <IconComponent fontSize='inherit' />
          </span>
          <h2 className={styles.categoryName}>{category}</h2>
          <Chip
            label={`${items.length}`}
            size='small'
            sx={{
              height: 22,
              minWidth: 28,
              bgcolor: 'rgba(124, 92, 252, 0.1)',
              color: '#a78bfa',
              fontWeight: 700,
              fontSize: '0.72rem',
              border: '1px solid rgba(124, 92, 252, 0.2)',
            }}
          />
        </div>
        {hasMore && (
          <Link href={`/${categoryUrl}`} className={styles.viewAll}>
            View all {items.length} →
          </Link>
        )}
      </div>

      {/* Item Grid */}
      <div className={styles.grid}>
        {displayItems.map((item) => (
          <ProductCard key={item.itemname} item={item} showCategory={false} />
        ))}
      </div>
    </section>
  );
}
