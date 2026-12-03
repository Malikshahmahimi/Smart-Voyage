import { IconArrowRight } from '@/components/shared/Icons';

/** Link to the other site (was the Business | Economy pill). */
export default function GlassToggle() {
  return (
    <a href="/economy" className="class-link class-link-business" id="class-toggle" data-class-link="">
      Economy fares <IconArrowRight />
    </a>
  );
}
