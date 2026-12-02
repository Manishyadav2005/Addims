import React, { useEffect } from 'react';
import { OG_IMAGE_URL, SITE_NAME, SITE_URL, type SeoMetadata } from '../../seo/seoConfig';

interface SeoHeadProps {
  meta: SeoMetadata;
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export const SeoHead: React.FC<SeoHeadProps> = ({ meta }) => {
  useEffect(() => {
    const canonicalUrl =
      meta.canonicalPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${meta.canonicalPath}`;
    const ogImage = meta.ogImage || OG_IMAGE_URL;
    const robots = meta.robots || 'index, follow';

    document.title = meta.title;

    upsertMetaTag('name', 'description', meta.description);
    if (meta.keywords) {
      upsertMetaTag('name', 'keywords', meta.keywords);
    }
    upsertMetaTag('name', 'robots', robots);
    upsertLinkTag('canonical', canonicalUrl);

    // Open Graph
    upsertMetaTag('property', 'og:title', meta.title);
    upsertMetaTag('property', 'og:description', meta.description);
    upsertMetaTag('property', 'og:image', ogImage);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:type', meta.ogType || 'website');
    upsertMetaTag('property', 'og:site_name', SITE_NAME);

    // Twitter / X
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', meta.title);
    upsertMetaTag('name', 'twitter:description', meta.description);
    upsertMetaTag('name', 'twitter:image', ogImage);

    // Dynamic JSON-LD structured data managed by route
    document.head
      .querySelectorAll('script[data-addims-seo-ld="true"]')
      .forEach((node) => node.remove());

    if (meta.jsonLd && meta.jsonLd.length > 0) {
      meta.jsonLd.forEach((schema) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-addims-seo-ld', 'true');
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    }
  }, [meta]);

  return null;
};
