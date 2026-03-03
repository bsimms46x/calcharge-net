export interface AffiliateItem {
  title: string;
  blurb: string;
  image_url: string | null;
  destination_url: string;
}

export function getAffiliateItems(): AffiliateItem[] {
  return [];
}
