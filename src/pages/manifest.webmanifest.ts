import type { APIRoute } from 'astro';
import { site } from '../site';
import getSiteIcon from '../utils/getSiteIcon';

const iconSizes = [192, 512];

export const GET: APIRoute = async () => {
  const icons = await Promise.all(
    iconSizes.map(async (size) => ({
      src: await getSiteIcon(size),
      sizes: `${size}x${size}`,
      type: 'image/png',
    }))
  );

  const manifest = {
    name: site.title,
    short_name: site.title,
    description: site.description,
    lang: site.lang,
    start_url: '/',
    display: 'standalone',
    background_color: site.backgroundColor,
    theme_color: site.themeColor,
    icons,
  };

  return new Response(JSON.stringify(manifest), {
    headers: { 'Content-Type': 'application/manifest+json' },
  });
};
