/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/insights/pre-scale-audit-7-technical-red-flags',
        destination: '/insights/digital-marketing-audit-diani-beach',
        permanent: true,
      },
      {
        source: '/insights/organic-vs-paid-social-media-marketing',
        destination: '/insights/social-media-management-mombasa-south-coast',
        permanent: true,
      },
      {
        source: '/insights/content-velocity-vs-content-authority',
        destination: '/insights/content-creation-tourism-businesses-kenya-coast',
        permanent: true,
      },
      {
        source: '/insights/social-media-content-strategy-from-scratch',
        destination: '/insights/social-media-marketing-hotels-diani-kenya',
        permanent: true,
      },
      {
        source: '/insights/social-media-campaign-metrics-to-track',
        destination: '/insights/digital-marketing-roi-tracking-mombasa-coast-kenya',
        permanent: true,
      },
      {
        source: '/insights/how-to-measure-social-media-marketing-success',
        destination: '/insights/digital-marketing-roi-tracking-mombasa-coast-kenya',
        permanent: true,
      },
      {
        source: '/insights/sme-automation-playbook-5-workflows',
        destination: '/insights/automate-customer-service-coastal-kenya',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'" },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
