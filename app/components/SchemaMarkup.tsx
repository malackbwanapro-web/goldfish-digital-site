import React from 'react';
import { SITE_CONFIG } from '@/lib/constants';
import { buildCanonicalUrl, serializeJsonLd } from '@/lib/seo';

export default function SchemaMarkup() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
        '@id': `${SITE_CONFIG.SITE_URL}/#organization`,
        'name': SITE_CONFIG.BRAND_NAME,
        'alternateName': ['Goldfish Digital', 'Goldfish Marketing Agency Kenya'],
        'founder': { '@id': `${SITE_CONFIG.SITE_URL}/about/#founder` },
        'url': SITE_CONFIG.SITE_URL,
        'logo': `${SITE_CONFIG.SITE_URL}/logo-light.png`,
        'image': `${SITE_CONFIG.SITE_URL}/og-image.png`,
        'description': 'Based in Diani, Kwale County. Using technology to solve problems and deliver desired outcomes for SMEs through website development, AI systems and automation, branding, content creation, and SEO across Kenya.',
        'telephone': `+${SITE_CONFIG.WHATSAPP_NUMBER}`,
        'email': SITE_CONFIG.OFFICIAL_INFO_EMAIL,
        'priceRange': '$$$',
        'currenciesAccepted': 'KES, USD, EUR, GBP',
        'paymentAccepted': 'Cash, Credit Card, M-Pesa, Bank Transfer',
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': SITE_CONFIG.HQ_CITY,
          'addressRegion': SITE_CONFIG.HQ_REGION,
          'postalCode': SITE_CONFIG.HQ_POSTAL_CODE,
          'addressCountry': 'KE'
        },
        'areaServed': [
          { '@type': 'AdministrativeArea', 'name': 'Coast Province, Kenya' },
          { '@type': 'City', 'name': 'Diani Beach' },
          { '@type': 'City', 'name': 'Mombasa' },
          { '@type': 'City', 'name': 'Nairobi' },
          { '@type': 'Country', 'name': 'Kenya' },
          { '@type': 'AdministrativeArea', 'name': 'East Africa' },
          { '@type': 'Place', 'name': 'International' },
          { '@type': 'Country', 'name': 'United Kingdom' },
          { '@type': 'Country', 'name': 'United States' },
          { '@type': 'AdministrativeArea', 'name': 'Europe' }
        ],
        'openingHoursSpecification': [
          {
            '@type': 'OpeningHoursSpecification',
            'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            'opens': '08:00',
            'closes': '18:00'
          },
          {
            '@type': 'OpeningHoursSpecification',
            'dayOfWeek': ['Saturday'],
            'opens': '09:00',
            'closes': '14:00'
          }
        ],
        'sameAs': [
          SITE_CONFIG.SOCIAL_LINKS.FACEBOOK,
          SITE_CONFIG.SOCIAL_LINKS.INSTAGRAM,
          SITE_CONFIG.SOCIAL_LINKS.TIKTOK,
        ],
        'hasOfferCatalog': {
          '@type': 'OfferCatalog',
          'name': 'Digital Growth & AI Services',
          'itemListElement': [
            {
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Service',
                'name': 'Website Design & Development',
                'url': buildCanonicalUrl('/services/smart-web-app-ecosystems')
              }
            },
            {
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Service',
                'name': 'SEO & Search Visibility Engineering',
                'url': buildCanonicalUrl('/services/advanced-visibility-engineering')
              }
            },
            {
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Service',
                'name': 'AI Systems & Automation for SMEs',
                'url': buildCanonicalUrl('/services/ai-automation-sme')
              }
            },
            {
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Service',
                'name': 'Branding & Content Creation',
                'url': buildCanonicalUrl('/services/brand-identity-content-creation')
              }
            },
            {
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Service',
                'name': 'Social Media & Paid Growth Management',
                'url': buildCanonicalUrl('/services/digital-presence-paid-growth-management')
              }
            },
            {
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Service',
                'name': 'Strategic Analytics & Audits',
                'url': buildCanonicalUrl('/services/strategic-analytics-audits')
              }
            }
          ]
        },
        'knowsAbout': [
          'Website Development',
          'AI Systems and Automation',
          'Content Creation',
          'Branding and Visual Identity',
          'Search Engine Optimization (SEO)',
          'Generative Engine Optimization (GEO)',
          'Answer Engine Optimization (AEO)',
          'AI Visibility Audits',
          'Hospitality Booking Engine Development',
          'International Hospitality & Tourism Marketing',
          'Direct Booking Conversion Funnels',
          'M-Pesa Payment Gateways',
          'WhatsApp AI Workflows'
        ]
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.goldfishmarketing.co.ke/#website',
        'url': 'https://www.goldfishmarketing.co.ke',
        'name': 'Goldfish Marketing',
        'alternateName': 'Goldfish Digital',
        'publisher': {
          '@id': 'https://www.goldfishmarketing.co.ke/#organization'
        },
        'inLanguage': 'en-KE'
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_CONFIG.SITE_URL}/#navigation`,
        'name': 'Primary Navigation',
        'itemListElement': [
          { '@type': 'SiteNavigationElement', 'position': 1, 'name': 'Services', 'url': `${SITE_CONFIG.SITE_URL}/services` },
          { '@type': 'SiteNavigationElement', 'position': 2, 'name': 'Work & Case Studies', 'url': `${SITE_CONFIG.SITE_URL}/portfolio` },
          { '@type': 'SiteNavigationElement', 'position': 3, 'name': 'Insights & Guides', 'url': `${SITE_CONFIG.SITE_URL}/insights` },
          { '@type': 'SiteNavigationElement', 'position': 4, 'name': 'About Goldfish Marketing', 'url': `${SITE_CONFIG.SITE_URL}/about` },
          { '@type': 'SiteNavigationElement', 'position': 5, 'name': 'Contact & Free Audit', 'url': `${SITE_CONFIG.SITE_URL}/contact` },
          { '@type': 'SiteNavigationElement', 'position': 6, 'name': 'Diani & Ukunda Digital Marketing', 'url': `${SITE_CONFIG.SITE_URL}/diani` },
          { '@type': 'SiteNavigationElement', 'position': 7, 'name': 'International Hospitality & Export Clients', 'url': `${SITE_CONFIG.SITE_URL}/international` }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schemaData) }}
    />
  );
}
