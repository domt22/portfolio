'use client';

import { useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';

// Only large screens with a mouse load the 3D scene. Everyone else gets the image,
// so phones never download or run the Three.js code.
const DESKTOP_QUERY = '(min-width: 1024px) and (pointer: fine)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

// Sizing and mask match the 3D container in ChipHero.tsx, so the swap does not shift the layout
function ChipImage() {
  return (
    <Image
      src="/images/chip-hero.webp"
      alt=""
      width={1184}
      height={1184}
      loading="eager"
      className="pointer-events-none relative -m-8 aspect-square w-[calc(100%+4rem)] max-w-116 select-none lg:-m-12 lg:w-[calc(100%+6rem)] lg:max-w-148 mask-[radial-gradient(ellipse_at_center,black_62%,transparent_76%)]"
      fetchPriority="high"
    />
  );
}

const ChipHero = dynamic(() => import('./ChipHero'), {
  ssr: false,
  loading: () => <ChipImage />,
});

export default function ChipHeroLoader() {
  const isDesktop = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false
  );

  return isDesktop ? <ChipHero /> : <ChipImage />;
}
