import type { APIRoute } from 'astro';
import { absoluteUrl, withBase } from '../lib/url';

// Read by crawlers only at the root of a domain: effective once the site has its own domain,
// harmless under the GitHub Pages project path.
export const GET: APIRoute = ({ site }) =>
  new Response(
    [
      'User-agent: *',
      'Allow: /',
      '',
      `Sitemap: ${absoluteUrl(withBase('sitemap-index.xml'), site)}`,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
