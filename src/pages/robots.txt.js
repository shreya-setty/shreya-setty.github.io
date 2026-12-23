// Search and AI crawlers are welcome (docs/QUALITY.md section 4; DESIGN.md section 15, item 11).
export function GET({ site }) {
  const base = site ?? new URL('https://example.invalid');
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /dev/',
    '',
    `Sitemap: ${new URL('/sitemap-index.xml', base).href}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
