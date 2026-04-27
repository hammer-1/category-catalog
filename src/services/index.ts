export { CatalogService } from './CatalogService';

/* ────────────────────────────────────────────────
   Singleton Instance
   ────────────────────────────────────────────────
   Wired with the repository singleton via constructor
   injection (Dependency Injection pattern).
   ──────────────────────────────────────────────── */
import { CatalogService } from './CatalogService';
import { catalogRepository } from '@/repositories';

export const catalogService = new CatalogService(catalogRepository);
