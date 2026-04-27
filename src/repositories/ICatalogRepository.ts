import { CatalogItem } from '@/types/catalog';

export interface ICatalogRepository {
  findAll(): CatalogItem[];

  findByCategory(urlCategory: string): CatalogItem[];

  findByCategoryAndSlug(urlCategory: string, slug: string): CatalogItem | null;

  getCategories(): string[];
}
