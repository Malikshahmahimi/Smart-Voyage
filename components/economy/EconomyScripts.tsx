'use client';

import { useEffect } from 'react';
import { initEconomyPage } from '@/lib/economy';

/** Starts the Economy page's interactions (particles, counters, forms, animations) after it loads. */
export default function EconomyScripts() {
  useEffect(() => {
    initEconomyPage();
  }, []);
  return null;
}
