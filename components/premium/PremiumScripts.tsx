'use client';

import { useEffect } from 'react';
import { initPremiumPage } from '@/lib/premium';

/** Starts the page's interactions (search, booking wizard, carousels, animations) after it loads. */
export default function PremiumScripts() {
  useEffect(() => {
    initPremiumPage();
  }, []);
  return null;
}
