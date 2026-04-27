/** Represents a single key-value property of a catalog item */
export interface ItemProp {
  label: string;
  value: string;
}

/** Represents a product item in the catalog */
export interface CatalogItem {
  itemname: string;
  category: string;
  image: string;
  itemprops: ItemProp[];
}

/** Items grouped by their category name */
export interface GroupedItems {
  [category: string]: CatalogItem[];
}

/** Aggregated stats for a single category */
export interface CategoryStats {
  name: string;
  slug: string;
  count: number;
}

/** Standardized API response wrapper */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

/** Query parameters supported by the catalog API */
export interface CatalogSearchParams {
  search?: string;
  grouped?: boolean;
  limit?: number;
}
