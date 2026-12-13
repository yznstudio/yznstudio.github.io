import type { APIRoute } from 'astro';

// Two language versions of one page, cross-linked with hreflang.
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const ar = new URL(base, site).href;
  const en = new URL(`${base}en/`, site).href;
  const bookAr = new URL(`${base}book/`, site).href;
  const bookEn = new URL(`${base}en/book/`, site).href;
  const bookAlt = `<xhtml:link rel="alternate" hreflang="ar" href="${bookAr}"/><xhtml:link rel="alternate" hreflang="en" href="${bookEn}"/>`;
  const lapAr = new URL(`${base}laptop/`, site).href;
  const lapEn = new URL(`${base}en/laptop/`, site).href;
  const lapAlt = `<xhtml:link rel="alternate" hreflang="ar" href="${lapAr}"/><xhtml:link rel="alternate" hreflang="en" href="${lapEn}"/>`;
  const alt = `<xhtml:link rel="alternate" hreflang="ar" href="${ar}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${ar}"/>`;
  const today = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>${ar}</loc><lastmod>${today}</lastmod>${alt}</url>
  <url><loc>${en}</loc><lastmod>${today}</lastmod>${alt}</url>
  <url><loc>${bookAr}</loc><lastmod>${today}</lastmod>${bookAlt}</url>
  <url><loc>${bookEn}</loc><lastmod>${today}</lastmod>${bookAlt}</url>
  <url><loc>${lapAr}</loc><lastmod>${today}</lastmod>${lapAlt}</url>
  <url><loc>${lapEn}</loc><lastmod>${today}</lastmod>${lapAlt}</url>
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
