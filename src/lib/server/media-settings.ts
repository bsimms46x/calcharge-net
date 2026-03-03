import { getSettings } from '$lib/server/settings';

function safeParseMap(value: string): Record<string, string> {
  if (!value.trim()) return {};

  try {
    const parsed = JSON.parse(value);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};

    return Object.fromEntries(
      Object.entries(parsed)
        .filter((entry): entry is [string, string] => typeof entry[0] === 'string' && typeof entry[1] === 'string')
        .map(([key, url]) => [key.trim(), url.trim()])
        .filter(([key, url]) => key && url)
    );
  } catch {
    return {};
  }
}

export async function getMediaSettings() {
  const settings = await getSettings([
    'city_image_map_json',
    'social_instagram_icon_url',
    'social_facebook_icon_url',
    'social_bluesky_icon_url',
    'social_youtube_icon_url',
    'social_pinterest_icon_url',
    'social_linkedin_icon_url'
  ]);

  return {
    cityImageMap: safeParseMap(settings.city_image_map_json || ''),
    socialIcons: {
      instagram: settings.social_instagram_icon_url || '',
      facebook: settings.social_facebook_icon_url || '',
      bluesky: settings.social_bluesky_icon_url || '',
      youtube: settings.social_youtube_icon_url || '',
      pinterest: settings.social_pinterest_icon_url || '',
      linkedin: settings.social_linkedin_icon_url || ''
    }
  };
}
