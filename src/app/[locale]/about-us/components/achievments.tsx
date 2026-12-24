'use client';

import { useTranslations } from 'next-intl';

import { Title } from '@/shared/ui/kit/title';

import { TextValue } from './text-value';

export const Achievments = () => {
  const t = useTranslations('companyOverview.achievments');

  return (
    <section className="flex flex-col bg-black py-20">
      <div className="container">
        <Title className="upp text-[112px] leading-[89.6px] tracking-[1.12px] text-[#FFF4E1] uppercase max-lg:text-[96px] max-md:text-[40px] max-md:leading-[130%] max-md:tracking-[1.12px]">
          {t('title')}
        </Title>
      </div>
      <TextValue
        title="Our Team"
        subtitle={t('subtitle')}
        text={t('text')}
        titleClassName="opacity-0 max-md:hidden"
        lineUpClassName="opacity-50"
      />
    </section>
  );
};
