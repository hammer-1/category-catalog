import Image from 'next/image';
import Link from 'next/link';
import { CatalogItem } from '@/types/catalog';
import { generateSlug, formatCategoryForUrl } from '@/utils/slug';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  item: CatalogItem;
  /** Maximum number of property chips to show (default: 3) */
  maxProps?: number;
  /** Whether to show the category badge overlay */
  showCategory?: boolean;
}

/**
 * Reusable product card component.
 * Server Component — no client-side JS needed.
 * Renders item image, name, property chips, and links to detail page.
 */
export default function ProductCard({
  item,
  maxProps = 3,
  showCategory = true,
}: ProductCardProps) {
  const slug = generateSlug(item.itemname);
  const categoryUrl = formatCategoryForUrl(item.category);
  const href = `/${categoryUrl}/${slug}`;

  return (
    <Link href={href} className={styles.card} aria-label={`View details for ${item.itemname}`}>
      <div className={styles.imageWrapper}>
        <Image
          src={item.image}
          alt={`${item.itemname} — ${item.category}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          priority={false}
        />
        {showCategory && (
          <span className={styles.categoryBadge}>{item.category}</span>
        )}
      </div>

      <div className={styles.content}>
        <h3 className={styles.itemName}>{item.itemname}</h3>

        <div className={styles.propsPreview}>
          {item.itemprops.slice(0, maxProps).map((prop) => (
            <span key={prop.label} className={styles.propChip}>
              <span className={styles.label}>{prop.label}:</span>
              {prop.value}
            </span>
          ))}
        </div>

        <div className={styles.viewMore}>
          View Details
          <span className={styles.arrow}>→</span>
        </div>
      </div>
    </Link>
  );
}
