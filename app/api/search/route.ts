import { extractCityAndCode, generateDynamicLuxuryFlights } from '@/lib/server/flights';
import { readFlights, readJsonBody } from '@/lib/server/store';

export const dynamic = 'force-dynamic';

/** Flight search: preset flights for known routes, generated estimates for any other route. */
export async function POST(req: Request) {
  try {
    const body = await readJsonBody(req);
    const fromStr = (body.from as string) || 'Mumbai (BOM)';
    const toStr = (body.to as string) || 'London (LHR)';
    const cabinClass = (body.cabinClass as string) || 'Business';
    const departDate = (body.departDate as string) || '';
    const returnDate = (body.returnDate as string) || '';
    const travelers = parseInt(String(body.travelers), 10) || 1;

    const fromInfo = extractCityAndCode(fromStr);
    const toInfo = extractCityAndCode(toStr);

    let matchedFlights = readFlights().filter(f => {
      const fromMatch = f.from.toUpperCase() === fromInfo.code || f.fromCity.toLowerCase().includes(fromInfo.city.toLowerCase());
      const toMatch = f.to.toUpperCase() === toInfo.code || f.toCity.toLowerCase().includes(toInfo.city.toLowerCase());
      return fromMatch && toMatch;
    });

    // If no exact pre-configured flight is found, generate dynamic luxury flights for this corridor
    if (matchedFlights.length === 0) {
      matchedFlights = generateDynamicLuxuryFlights(fromInfo, toInfo, cabinClass, departDate, returnDate);
    }

    // Format response with active pricing per traveler and savings matrix
    const results = matchedFlights.map(f => {
      let wholesale = f.businessWholesale;
      let retail = f.businessRetail;

      if (cabinClass === 'First') {
        wholesale = f.firstWholesale || Math.round(f.businessWholesale * 1.8);
        retail = f.firstRetail || Math.round(f.businessRetail * 1.8);
      } else if (cabinClass === 'Economy') {
        wholesale = f.economyWholesale || Math.round(f.businessWholesale * 0.35);
        retail = f.economyRetail || Math.round(f.businessRetail * 0.35);
      }

      const totalWholesale = wholesale * travelers;
      const totalRetail = retail * travelers;
      const totalSavings = totalRetail - totalWholesale;
      const savingsPercentage = Math.round((totalSavings / totalRetail) * 100);

      return {
        id: f.id,
        airline: f.airline,
        airlineCode: f.airlineCode,
        logo: f.logo || `https://assets.duffel.com/img/airlines/for-light-background/full-color-logo/${f.airlineCode}.svg`,
        flightNumber: f.flightNumber,
        aircraft: f.aircraft,
        from: f.from,
        fromCity: f.fromCity,
        to: f.to,
        toCity: f.toCity,
        departTime: f.departTime,
        arriveTime: f.arriveTime,
        duration: f.duration,
        stops: f.stops,
        stopDetails: f.stopDetails,
        cabinClass,
        travelers,
        pricePerPax: wholesale,
        retailPricePerPax: retail,
        totalWholesale,
        totalRetail,
        totalSavings,
        savingsPercentage,
        amenities: f.amenities || [
          '180° Lie-Flat Bed with Mattress',
          'Complimentary Luxury Sedan Pickup',
          'Gourmet Multi-Course Dining',
          'Lounge Access & Fast Track Security',
        ],
      };
    });

    return Response.json({
      success: true,
      count: results.length,
      query: { from: fromInfo, to: toInfo, cabinClass, departDate, returnDate, travelers },
      flights: results,
    });
  } catch (err) {
    console.error('Search error:', err);
    return Response.json({ success: false, error: 'Internal search engine error' }, { status: 500 });
  }
}
