import { Metadata } from 'next';
import { catalogService } from '@/services';
import { generateSlug, formatCategoryForUrl } from '@/utils/slug';
import { ItemDetailPageTemplate } from '@/modules/item-detail';

interface ItemPageProps {
  params: {
    category: string;
    slug: string;
  };
}

/**
 * SEO metadata — generated at build time.
 */
export async function generateMetadata({
  params,
}: ItemPageProps): Promise<Metadata> {
  const item = catalogService.getItemByCategoryAndSlug(params.category, params.slug);

  if (!item) {
    return { title: 'Product Not Found' };
  }

  const propsPreview = item.itemprops
    .slice(0, 3)
    .map((p) => `${p.label}: ${p.value}`)
    .join(' · ');

  return {
    title: item.itemname,
    description: `${item.itemname} — ${item.category}. ${propsPreview}`,
  };
}

/**
 * Static params for SSG.
 */
export async function generateStaticParams() {
  const items = catalogService.getAllItems();
  return items.map((item) => ({
    category: formatCategoryForUrl(item.category),
    slug: generateSlug(item.itemname),
  }));
}

/**
 * Item Detail Route — thin wrapper.
 * All layout/logic lives in the module template.
 */
export default function ItemPage({ params }: ItemPageProps) {
  return <ItemDetailPageTemplate category={params.category} slug={params.slug} />;
}
