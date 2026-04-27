import ItemDetails from '@/modules/item-detail/components/ItemDetails/ItemDetails';
import { catalogService } from '@/services';
import { notFound } from 'next/navigation';

interface ItemDetailPageTemplateProps {
  category: string;
  slug: string;
}

/**
 * Item Detail Page Template.
 * Displays full item details with dynamic property rendering.
 */
export default function ItemDetailPageTemplate({ category, slug }: ItemDetailPageTemplateProps) {
  const item = catalogService.getItemByCategoryAndSlug(category, slug);

  if (!item) {
    notFound();
  }

  return (
    <div className='pageContainer'>
      <ItemDetails item={item} />
    </div>
  );
}
