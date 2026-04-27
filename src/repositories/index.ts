export { type ICatalogRepository } from './ICatalogRepository';
export { JsonCatalogRepository } from './JsonCatalogRepository';

import { JsonCatalogRepository } from './JsonCatalogRepository';

export const catalogRepository = new JsonCatalogRepository();
