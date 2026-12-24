'use client';

import { useTranslations } from 'next-intl';

import { GreyDot } from '@/shared/ui/components/grey-dot';
import { HeroTitle } from '@/shared/ui/components/hero-title';
import { LargeActionBtn } from '@/shared/ui/components/large-action-btn';
import { Text } from '@/shared/ui/kit/text';
import { Title } from '@/shared/ui/kit/title';

const getSteps = (t: ReturnType<typeof useTranslations>) => [
  {
    label: t('steps.0.label', {
      fallback: 'of industry experience per founder',
    }),
    value: t('steps.0.value', { fallback: '10+ Years' }),
  },
  {
    label: t('steps.1.label', {
      fallback: 'advertising, marketing and communications projects delivered',
    }),
    value: t('steps.1.value', { fallback: '500+' }),
  },
  {
    label: t('steps.2.label', {
      fallback: 'clients supported across our team’s careers',
    }),
    value: t('steps.2.value', { fallback: '200+' }),
  },
  {
    label: t('steps.3.label', {
      fallback: 'branding and visual communication projects completed',
    }),
    value: t('steps.3.value', { fallback: '50+' }),
  },
];

export const WhoWeAre = () => {
  const t = useTranslations('home.whoWeAre');

  const steps = getSteps(t);

  return (
    <section className="container flex flex-col gap-10 pt-[174px] max-md:pt-[126px]">
      <HeroTitle
        title={t('title', { fallback: 'Who We Are' })}
        subtitle={t('subtitle', {
          fallback: 'The Team Behind Hostixie',
        })}
        text={[
          t('text', {
            fallback:
              'Hostixie brings together specialists in advertising, market research, media planning, public relations and design. Before founding the agency, we worked with businesses across a range of industries, helping them understand their audiences and communicate what sets them apart.',
          }),
          t('text2', {
            fallback:
              'We created Hostixie to bring that experience into one team. Today, the people who research your market work alongside those who shape your message, design your campaign and choose where it will appear.',
          }),
        ]}
      />
      <section className="flex flex-col gap-10 border-t border-t-[#A4A189] pt-[48px]">
        <Title as="h3" size="5xl">
          {t('keyStats', { fallback: 'Key Stats About Us:' })}
        </Title>
        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-2.5">
            <Title as="h4" size="3xl" className="max-md:text-xl">
              {t('statsSubtitle', {
                fallback: 'Our Team’s Experience at a Glance',
              })}
            </Title>
            <Text size="xl" color="grey" className="max-md:text-base">
              {t('statsNote', {
                fallback:
                  'These figures cover our team members’ professional careers, including work completed before Hostixie was founded.',
              })}
            </Text>
          </div>
          <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
            {steps.map(step => (
              <GridCard key={step.label} {...step} />
            ))}
          </div>
          <div className="rounded-xl border border-[#A4A189] p-4">
            <LargeActionBtn href="/about-us">
              {t('exploreOurStory', { fallback: 'Explore Our Story' })}
            </LargeActionBtn>
          </div>
        </section>
      </section>
    </section>
  );
};

const GridCard = ({ label, value }: { label: string; value: string }) => (
  <div className="relative flex flex-col gap-[65px] rounded-xl border border-[#A4A189] p-6 max-md:gap-6">
    <Text color="grey" size="xs" className="min-h-[2lh] pr-6 max-md:min-h-[36px]" uppercase>
      {label}
    </Text>
    <div className="flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-2">
      <span className="bg-primary h-4 w-4 rounded-full" />
      <Text
        size="5xl"
        className="text-[38px] max-md:text-[32px] max-md:leading-[120%]"
      >
        {value}
      </Text>
      <span />
    </div>
    <GreyDot className="absolute top-6 right-6" />
    <GreyDot className="absolute right-6 bottom-6" />
    <GreyDot className="absolute bottom-6 left-6" />
    <div />
  </div>
);
