import type { APIRoute } from 'astro';
import { siteContent as c } from '../content/site';
import { path } from '../lib/paths';

export const GET: APIRoute = ({ site }) => {
  const ready = c.publicationApproved;
  const body = ready
    ? `User-agent: *\nAllow: /\nSitemap: ${new URL(path('sitemap-index.xml'), site).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
