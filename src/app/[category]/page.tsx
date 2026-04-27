import { Metadata } from 'next';
import { catalogService } from '@/services';
import { formatCategoryForUrl, formatCategoryForDisplay } from '@/utils/slug';
import { CategoryPageTemplate } from '@/modules/category';

interface CategoryPageProps {
  params: { category: string };
}

/**
 * SEO metadata — generated at build time.
 */
export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const displayName = formatCategoryForDisplay(params.category);
  const items = catalogService.getItemsByCategory(params.category);

  if (items.length === 0) {
    return { title: 'Category Not Found' };
  }

  return {
    title: `${displayName} — Browse All`,
    description: `Explore ${items.length} ${displayName.toLowerCase()} in our catalog.`,
  };
}

/**
 * Static params for SSG.
 */
export async function generateStaticParams() {
  const categories = catalogService.getCategories();
  return categories.map((category) => ({
    category: formatCategoryForUrl(category),
  }));
}

/**
 * Category Route — thin wrapper.
 * All layout/logic lives in the module template.
 */
export default function CategoryPage({ params }: CategoryPageProps) {
  return <CategoryPageTemplate category={params.category} />;
}
