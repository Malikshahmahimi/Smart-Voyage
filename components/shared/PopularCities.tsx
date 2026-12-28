import { cityHeading } from '@/components/pages/CityView';
import { cityPath, getCities, HUB_PATH, isIndian, type CityKind } from '@/lib/cities';

// "Popular cities" on the Business and Economy home pages: links visitors and Google to the city pages.
export default function PopularCities({ kind }: { kind: CityKind }) {
  const cities = getCities(kind);
  const business = kind === 'business';
  const groups = business ? [cities] : [cities.filter(isIndian), cities.filter(c => !isIndian(c))];
  return (
    <section className={business ? 'popular-cities' : 'popular-cities popular-cities-dark'} id="cities">
      <div className="container">
        <h2>{business ? 'Business Class from India’s top cities and the Gulf' : 'Cheap flights across India and beyond'}</h2>
        <p>{business ? 'See the airlines, flying times and what to check for each city.' : 'Choose your city to compare airlines, airports and the cheapest times to fly.'}</p>
        {groups.map((g, i) => (
          <ul key={i} className="city-links">{g.map(c => <li key={c.slug}><a href={cityPath(kind, c.slug)}>{cityHeading(kind, c)}</a></li>)}</ul>
        ))}
        <a href={HUB_PATH[kind]} className="popular-cities-all">All cities</a>
      </div>
    </section>
  );
}
