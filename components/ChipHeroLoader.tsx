'use client';

import dynamic from 'next/dynamic';

const ChipHero = dynamic(() => import('./ChipHero'), {
  ssr: false,
  loading: () => (
    <div className="aspect-square w-full max-w-100 animate-pulse rounded-2xl bg-base-200/40 lg:max-w-125" />
  ),
});

export default function ChipHeroLoader() {
  return <ChipHero />;
}
