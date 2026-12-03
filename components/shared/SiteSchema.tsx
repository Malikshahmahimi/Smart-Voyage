import { SITE_URL } from '@/lib/site';
import { INSTAGRAM_URL } from '@/lib/social';

// Tells Google the site's name ("Smart Voyage") and logo, and links the Instagram profile.
// https://developers.google.com/search/docs/appearance/site-names and /structured-data/logo
export default function SiteSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'Smart Voyage', alternateName: 'smartvoyage.in', url: `${SITE_URL}/` },
      {
        '@type': 'TravelAgency',
        '@id': `${SITE_URL}/#organization`,
        name: 'Smart Voyage',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/icon-512.png`,
        image: `${SITE_URL}/icon-512.png`,
        sameAs: [INSTAGRAM_URL],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
