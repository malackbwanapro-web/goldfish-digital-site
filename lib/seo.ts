import type { Metadata } from 'next';
import { SITE_CONFIG } from './constants';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: string;
  imageAlt?: string;
  fit?: boolean;
}

/**
 * Fit a page title cleanly within Google SERP limits (<= 60 characters)
 * without cutting mid-word.
 */
export function fitMetaTitle(raw: string, max = 60): string {
  const clean = raw.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;

  const stripped = clean.replace(/\s*[|\-–—]\s*Goldfish Marketing$/i, '').trim();
  if (stripped.length <= max) return stripped;

  const cut = stripped.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const base = (lastSpace > 20 ? cut.slice(0, lastSpace) : cut).replace(/[,:;\-–—]+$/, '').trim();
  return `${base}…`;
}

/**
 * Fit a meta description cleanly within Google SERP limits (<= 155 characters)
 * without cutting mid-word.
 */
export function fitMetaDescription(raw: string, max = 155): string {
  const clean = raw.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;

  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const base = (lastSpace > 40 ? cut.slice(0, lastSpace) : cut).replace(/[,:;\-–—]+$/, '').trim();
  return `${base}…`;
}

/**
 * Build a canonical URL anchored to SITE_CONFIG.SITE_URL.
 */
export function buildCanonicalUrl(path = ''): string {
  if (!path || path === '/') return SITE_CONFIG.SITE_URL;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_CONFIG.SITE_URL}${normalized}`;
}

/**
 * Build a Schema.org BreadcrumbList node with 1-indexed positions.
 */
export function buildBreadcrumbSchema(
  items: BreadcrumbItem[],
  options?: { id?: string; includeContext?: boolean }
) {
  const includeContext = options?.includeContext ?? true;
  return {
    ...(includeContext ? { '@context': 'https://schema.org' } : {}),
    '@type': 'BreadcrumbList',
    ...(options?.id ? { '@id': options.id } : {}),
    itemListElement: items.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: buildCanonicalUrl(entry.path),
    })),
  };
}

/**
 * Build consistent Next.js page Metadata with canonical, OpenGraph (including siteName), and Twitter cards.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  type = 'website',
  image = '/og-image.png',
  imageAlt,
  fit = false,
}: PageMetadataOptions): Metadata {
  const finalTitle = fit ? fitMetaTitle(title, 60) : title;
  const finalDescription = fit ? fitMetaDescription(description, 155) : description;
  const canonicalUrl = buildCanonicalUrl(path);

  return {
    title: { absolute: finalTitle },
    description: finalDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type,
      siteName: SITE_CONFIG.BRAND_NAME,
      locale: 'en_KE',
      url: canonicalUrl,
      title: finalTitle,
      description: finalDescription,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt ?? finalTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: finalTitle,
      description: finalDescription,
      images: [image],
    },
  };
}

/**
 * Safely serialize JSON-LD for inline <script> injection.
 */
export function serializeJsonLd(schema: unknown): string {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}
