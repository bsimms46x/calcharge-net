import type { LayoutServerLoad } from './$types';
import { getSettings } from '$lib/server/settings';
import { getMediaSettings } from '$lib/server/media-settings';

export const load: LayoutServerLoad = async ({ url, locals }) => {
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
    'social_x_url',
    'social_linkedin_url',
    'social_facebook_url',
    'social_instagram_url',
    'social_bluesky_url',
    'social_youtube_url',
    'social_pinterest_url'
  ];

  const [s, media] = await Promise.all([getSettings(keys), getMediaSettings()]);
  const path = url.pathname;

  const pageType =
    path === '/' ? 'home' :
    path.startsWith('/cities') ? 'cities' :
    path.startsWith('/city/') ? 'city_detail' :
    path.startsWith('/station/') ? 'station' :
    path.startsWith('/blog') ? 'blog' :
    path.startsWith('/map') ? 'map' :
    'global';

  const topByType: Record<string, string> = {
    home: s.ad_home_top,
    cities: s.ad_cities_top,
    city_detail: s.ad_city_detail_top,
    station: s.ad_station_top,
    blog: s.ad_blog_top,
    map: s.ad_map_top,
    global: ''
  };

  const bottomByType: Record<string, string> = {
    home: s.ad_home_bottom,
    cities: s.ad_cities_bottom,
    city_detail: s.ad_city_detail_bottom,
    station: s.ad_station_bottom,
    blog: s.ad_blog_bottom,
    map: s.ad_map_bottom,
    global: ''
  };

  const gaMatch = (s.analytics_header_script || '').match(/G-[A-Z0-9]+/i);
  const analyticsMeasurementId = gaMatch ? gaMatch[0].toUpperCase() : '';

  const analyticsInitScript = analyticsMeasurementId
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${analyticsMeasurementId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${analyticsMeasurementId}');</script>`
    : '';

  return {
    brand: locals.brand ?? {
      key: 'calcharge',
      name: 'CalCharge',
      domain: 'calcharge.net',
      themeColor: '#0ea5e9',
      defaultState: 'CA',
      scope: 'statewide'
    },
    monetization: {
      analyticsMeasurementId,
      analyticsInitScript,
      analyticsHeaderScript: s.analytics_header_script,
      analyticsFooterScript: s.analytics_footer_script,
      adGlobalHeaderScript: s.ad_global_header_script,
      adGlobalTop: s.ad_global_top,
      adGlobalBottom: s.ad_global_bottom,
      adPageTop: topByType[pageType] || '',
      adPageBottom: bottomByType[pageType] || ''
    },
    social: {
      x: s.social_x_url || '',
      linkedin: s.social_linkedin_url || '',
      facebook: s.social_facebook_url || '',
      instagram: s.social_instagram_url || '',
      bluesky: s.social_bluesky_url || '',
      youtube: s.social_youtube_url || '',
      pinterest: s.social_pinterest_url || ''
    },
    socialIcons: media.socialIcons
  };
};
