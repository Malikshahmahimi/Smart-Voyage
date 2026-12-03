'use client';

import { useState } from 'react';

/**
 * Phones only (hidden by CSS on larger screens): the itinerary shows the first points of each day,
 * and this button opens the full day-by-day plan.
 */
export default function ItineraryToggle() {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      className="dp-days-toggle"
      aria-expanded={open}
      onClick={e => {
        const list = (e.currentTarget as HTMLElement).previousElementSibling;
        list?.classList.toggle('is-open', !open);
        if (open) list?.scrollIntoView({ block: 'start', behavior: 'smooth' });
        setOpen(!open);
      }}
    >
      {open ? 'Show less' : 'Show full itinerary'}
    </button>
  );
}
