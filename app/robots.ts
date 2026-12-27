import { SITE_CONFIG } from '@/lib/constants';
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_CONFIG.SITE_URL;
  const disallowedPaths = ['/api/', '/style-guide'];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: disallowedPaths,
      },
      {
        // AI search, citation, and user-initiated retrieval fetchers
        userAgent: [
          'OAI-SearchBot',
          'ChatGPT-User',
          'Claude-SearchBot',
          'Claude-User',
          'PerplexityBot',
          'Perplexity-User',
          'Meta-WebIndexer',
          'Applebot',
          'DuckAssistBot',
          'YouBot',
        ],
        allow: '/',
        disallow: disallowedPaths,
      },
      {
        // AI model training crawlers (preserves open policy while protecting private paths)
        userAgent: [
          'GPTBot',
          'ClaudeBot',
          'Google-Extended',
          'Meta-ExternalAgent',
          'Applebot-Extended',
          'Bytespider',
        ],
        allow: '/',
        disallow: disallowedPaths,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
