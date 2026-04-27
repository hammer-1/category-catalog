import catalogData from '@/data/catalog.json';
import { CatalogItem } from '@/types/catalog';
import { ICatalogRepository } from './ICatalogRepository';
import { generateSlug, formatCategoryForUrl } from '@/utils/slug';

export class JsonCatalogRepository implements ICatalogRepository {
  private readonly items: CatalogItem[];

  constructor() {
    this.items = catalogData as CatalogItem[];
  }

  findAll(): CatalogItem[] {
    return this.items;
  }

  findByCategory(urlCategory: string): CatalogItem[] {
    return this.items.filter((item) => formatCategoryForUrl(item.category) === urlCategory);
  }

  findByCategoryAndSlug(urlCategory: string, slug: string): CatalogItem | null {
    const found = this.items.find(
      (item) => formatCategoryForUrl(item.category) === urlCategory && generateSlug(item.itemname) === slug,
    );
    return found ?? null;
  }

  getCategories(): string[] {
    const categorySet = new Set(this.items.map((item) => item.category));
    return Array.from(categorySet);
  }
}
