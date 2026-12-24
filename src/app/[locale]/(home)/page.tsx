import type { Metadata } from 'next';
import Image from 'next/image';

import {
  Clients,
  Hero,
  InsightsAndNews,
  MakeItHappen,
  OurApproach,
  WhatWeDo,
  WhoWeAre,
} from './components';

export const metadata: Metadata = {
  title: 'Advertising & Marketing Services for Businesses | Hostixie',
  description:
    'Hostixie helps businesses with advertising, marketing strategy, research, PR, communications, and creative services designed around clear objectives.',
  openGraph: {
    title: 'Advertising & Marketing Services for Businesses | Hostixie',
    description:
      'Hostixie helps businesses with advertising, marketing strategy, research, PR, communications, and creative services designed around clear objectives.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Advertising & Marketing Services for Businesses | Hostixie',
    description:
      'Hostixie helps businesses with advertising, marketing strategy, research, PR, communications, and creative services designed around clear objectives.',
  },
};

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <WhatWeDo />
      <OurApproach />
      <section className="relative mt-[180px] mb-[72px] h-[1200px] max-md:h-[800px]">
        <Image
          className="object-cover"
          src="/images/home/marketing-strategy.jpg"
          alt="Office workspace with people at their desks seen through a glass wall"
          fill
          unoptimized
        />
        <Image
          className="absolute bottom-0 left-0 h-[100px] w-full object-cover"
          src="/images/home/bottom-line.svg"
          alt=""
          width={1440}
          height={100}
          unoptimized
        />
      </section>
      <Clients />
      <WhoWeAre />
      <section className="relative mt-[175px] h-[1200px] max-md:h-[800px]">
        <Image
          className="object-cover"
          src="/images/home/business-communications.jpg"
          alt="Man working on a laptop by an airplane window"
          fill
          unoptimized
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black to-[rgba(0,0,0,0)] to-[7.3%]"
        />
        <Image
          className="absolute right-0 bottom-0 h-[100px] w-full object-cover"
          src="/images/home/bottom-line-w.svg"
          alt=""
          width={1440}
          height={100}
          unoptimized
        />
      </section>
      <InsightsAndNews />
      <MakeItHappen />
    </main>
  );
}
