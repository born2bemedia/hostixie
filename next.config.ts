import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/web-hosting',
        destination: '/en/advertising-services',
        permanent: true,
      },
      {
        source: '/web-development',
        destination: '/en/marketing-communications',
        permanent: true,
      },
      {
        source: '/:locale/web-hosting',
        destination: '/:locale/advertising-services',
        permanent: true,
      },
      {
        source: '/:locale/web-development',
        destination: '/:locale/marketing-communications',
        permanent: true,
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
