import type { PageServerLoad } from './$types';
import { getAffiliateItems } from '$lib/server/affiliate';

const PAGE_SIZE = 12;

const RESOURCE_ITEMS = [
  {
    title: 'NACS to J1772 Adapter',
    blurb: 'Useful for accessing more AC chargers with a compact adapter.',
    image_url: null,
    destination_url: 'https://www.amazon.com/',
    category: 'Adapters'
  },
  {
    title: 'Portable EV Charger',
    blurb: 'A travel-friendly backup charger for road trips and emergencies.',
    image_url: null,
    destination_url: 'https://www.amazon.com/',
    category: 'Chargers'
  },
  {
    title: 'Heavy-Duty Extension Cord',
    blurb: 'A charging-safe extension option for home and garage setups.',
    image_url: null,
    destination_url: 'https://www.amazon.com/',
    category: 'Cables'
  }
];

export const load: PageServerLoad = async ({ url }) => {
  const page = Math.max(1, Number(url.searchParams.get('page') ?? '1'));
  const q = (url.searchParams.get('q') ?? '').trim().toLowerCase();
  const category = (url.searchParams.get('category') ?? '').trim();

  const filtered = RESOURCE_ITEMS.filter((item) => {
    const matchesQuery = !q || `${item.title} ${item.blurb} ${item.category}`.toLowerCase().includes(q);
    const matchesCategory = !category || item.category === category;
    return matchesQuery && matchesCategory;
  });

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const grouped = paged.reduce<Record<string, typeof RESOURCE_ITEMS>>((acc, item) => {
    (acc[item.category] ??= []).push(item);
    return acc;
  }, {});
  const categories = Object.keys(grouped);

  return {
    q,
    category,
    page,
    total,
    totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    categoryOptions: [...new Set(RESOURCE_ITEMS.map((item) => item.category))],
    categories,
    grouped,
    affiliateItems: getAffiliateItems()
  };
};
