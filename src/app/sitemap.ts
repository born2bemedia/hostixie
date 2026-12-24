import type { MetadataRoute } from 'next';

import { getAllArticleSlugs } from '@/features/news/model/articles';

import { routing } from '@/i18n/routing';

import { SITE_URL } from '@/shared/config/site';

const PAGES = [
  '',
  '/advertising-services',
  '/marketing-communications',
  '/our-approach',
  '/clients',
  '/about-us',
  '/careers',
  '/news',
  '/contact',
  '/cookie-policy',
  '/privacy-policy',
  '/refund-policy',
  '/terms-and-conditions',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...PAGES,
    ...getAllArticleSlugs().map(slug => `/news/${slug}`),
  ];

  return paths.flatMap(path => {
    const languages = Object.fromEntries(
      routing.locales.map(locale => [locale, `${SITE_URL}/${locale}${path}`]),
    );

    return routing.locales.map(locale => ({
      url: languages[locale],
      alternates: { languages },
    }));
  });
}
