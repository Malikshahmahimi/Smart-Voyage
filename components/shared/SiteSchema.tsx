import { SITE_URL } from '@/lib/site';
import { BUSINESS } from '@/lib/seo';
import { GOOGLE_REVIEWS_URL, INSTAGRAM_URL } from '@/lib/social';

// Tells Google and other search engines who Smart Voyage is: name, logo, address, phone and hours.
// No star rating here: Google does not allow a business to mark up reviews of itself.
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
        description: 'Travel company in Mumbai for Business Class, First Class and economy flights from India, holiday packages and Umrah.',
        telephone: BUSINESS.phone,
        email: BUSINESS.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS.street,
          addressLocality: BUSINESS.city,
          addressRegion: BUSINESS.region,
          postalCode: BUSINESS.postalCode,
          addressCountry: 'IN',
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
        areaServed: { '@type': 'Country', name: 'India' },
        hasMap: GOOGLE_REVIEWS_URL,
        sameAs: [INSTAGRAM_URL],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
