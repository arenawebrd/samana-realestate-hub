import type { APIRoute } from 'astro';
import { business } from '../data/business';

export const GET: APIRoute = () => {
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    '# Block build artefacts and common unwanted paths',
    'Disallow: /404',
    '',
    `Sitemap: ${business.siteUrl}/sitemap-index.xml`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
