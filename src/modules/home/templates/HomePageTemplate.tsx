import { catalogService } from '@/services';
import CategorySection from '@/modules/home/components/CategorySection/CategorySection';
import styles from './HomePage.module.css';

/**
 * Home Page Template.
 *
 * Displays all categories with preview items in a section-based layout.
 * Each category is clearly visible — users can distinguish between
 * categories at a glance.
 */
export default function HomePageTemplate() {
  const groupedItems = catalogService.getItemsGroupedByCategory();
  const categories = Object.keys(groupedItems);

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <h1 className={styles.title}>Product Catalog</h1>
        <p className={styles.subtitle}>
          {categories.length} categories · {Object.values(groupedItems).reduce((s, i) => s + i.length, 0)} products
        </p>
      </div>

      <div className={styles.sections}>
        {categories.map((category) => (
          <CategorySection
            key={category}
            category={category}
            items={groupedItems[category]}
            previewLimit={4}
          />
        ))}
      </div>
    </div>
  );
}
