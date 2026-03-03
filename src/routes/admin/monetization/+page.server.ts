import type { Actions, PageServerLoad } from './$types';
import { getSettings, setSetting } from '$lib/server/settings';
import { redirect } from '@sveltejs/kit';

const keys = [
  'analytics_header_script',
  'analytics_footer_script',
  'ad_global_header_script',
  'ad_global_top',
  'ad_global_bottom',
  'ad_home_top',
  'ad_home_bottom',
  'ad_cities_top',
  'ad_cities_bottom',
  'ad_city_detail_top',
  'ad_city_detail_bottom',
  'ad_station_top',
  'ad_station_bottom',
  'ad_blog_top',
  'ad_blog_bottom',
  'ad_map_top',
  'ad_map_bottom',
  'monetization_affiliate_disclosure',
  'city_image_map_json',
  'social_instagram_icon_url',
  'social_facebook_icon_url',
  'social_bluesky_icon_url',
  'social_youtube_icon_url',
  'social_pinterest_icon_url',
  'social_linkedin_icon_url'
] as const;

export const load: PageServerLoad = async () => {
  const values = await getSettings([...keys]);
  return values;
};

export const actions: Actions = {
  save: async ({ request }) => {
    const form = await request.formData();
    await Promise.all(
      keys.map((k) => setSetting(k, String(form.get(k) ?? '')))
    );
    throw redirect(303, '/admin/monetization');
  }
};
