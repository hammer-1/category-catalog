import { ICatalogRepository } from '@/repositories/ICatalogRepository';
import {
  CatalogItem,
  GroupedItems,
  CategoryStats,
} from '@/types/catalog';
import { formatCategoryForUrl } from '@/utils/slug';

/* ════════════════════════════════════════════════
   Catalog Service — Business Logic Layer
   ════════════════════════════════════════════════

   Contains ALL business logic for the catalog domain.
   Depends on ICatalogRepository (abstraction), not a
   concrete data source.

   Responsibilities:
   - Data transformation (grouping, slicing)
   - Search/filtering logic
   - Aggregation (category stats)
   - Preview limiting for home page

   Does NOT handle:
   - HTTP concerns (status codes, headers)
   - Raw data access (that's the repository)
   - UI concerns (that's the frontend)
   ════════════════════════════════════════════════ */

export class CatalogService {
  constructor(private readonly repository: ICatalogRepository) {}

  /* ── Delegate methods (thin wrappers) ── */

  /**
   * Returns all catalog items.
   */
  getAllItems(): CatalogItem[] {
    return this.repository.findAll();
  }

  /**
   * Returns all unique category names.
   */
  getCategories(): string[] {
    return this.repository.getCategories();
  }

  /**
   * Returns all items for a given URL-formatted category.
   */
  getItemsByCategory(urlCategory: string): CatalogItem[] {
    return this.repository.findByCategory(urlCategory);
  }

  /**
   * Finds a single item by category + slug.
   * Returns null if not found.
   */
  getItemByCategoryAndSlug(
    urlCategory: string,
    slug: string
  ): CatalogItem | null {
    return this.repository.findByCategoryAndSlug(urlCategory, slug);
  }

  /* ── Business logic methods ── */

  /**
   * Groups all items by their category.
   * Returns an object with category names as keys.
   *
   * @example
   * { "Cars": [item1, item2], "Phones": [item3] }
   */
  getItemsGroupedByCategory(): GroupedItems {
    const items = this.repository.findAll();
    return items.reduce<GroupedItems>((groups, item) => {
      const category = item.category;
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(item);
      return groups;
    }, {});
  }

  /**
   * Returns a limited number of items per category.
   * Used for home page preview cards.
   *
   * @param limit — Max items per category (default: 4)
   */
  getPreviewItemsByCategory(limit: number = 4): GroupedItems {
    const grouped = this.getItemsGroupedByCategory();
    const preview: GroupedItems = {};

    for (const [category, items] of Object.entries(grouped)) {
      preview[category] = items.slice(0, limit);
    }

    return preview;
  }

  /**
   * Searches items by name or category (case-insensitive).
   * Returns matching items sorted by relevance (name match first).
   *
   * @param query — Search term
   */
  searchItems(query: string): CatalogItem[] {
    if (!query || query.trim().length === 0) {
      return this.repository.findAll();
    }

    const normalizedQuery = query.toLowerCase().trim();
    const items = this.repository.findAll();

    // Separate into name matches (higher relevance) and category matches
    const nameMatches: CatalogItem[] = [];
    const categoryMatches: CatalogItem[] = [];
    const propMatches: CatalogItem[] = [];

    for (const item of items) {
      if (item.itemname.toLowerCase().includes(normalizedQuery)) {
        nameMatches.push(item);
      } else if (item.category.toLowerCase().includes(normalizedQuery)) {
        categoryMatches.push(item);
      } else if (
        item.itemprops.some(
          (prop) =>
            prop.label.toLowerCase().includes(normalizedQuery) ||
            prop.value.toLowerCase().includes(normalizedQuery)
        )
      ) {
        propMatches.push(item);
      }
    }

    // Return sorted by relevance: name > category > props
    return [...nameMatches, ...categoryMatches, ...propMatches];
  }

  /**
   * Returns aggregated statistics for each category.
   * Includes display name, URL slug, and item count.
   */
  getCategoryStats(): CategoryStats[] {
    const grouped = this.getItemsGroupedByCategory();

    return Object.entries(grouped).map(([category, items]) => ({
      name: category,
      slug: formatCategoryForUrl(category),
      count: items.length,
    }));
  }
}
