import { IconArrowRight } from '@/components/shared/Icons';

/** Link to the Business Class site (was the Business | Economy pill). */
export default function GlassToggle() {
  return (
    <a href="/" className="class-link class-link-economy" id="class-toggle" data-class-link="">
      Experience Business Class <IconArrowRight />
    </a>
  );
}
