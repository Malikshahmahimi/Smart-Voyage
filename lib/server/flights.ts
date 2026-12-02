// Flight search helpers (moved from the old server.js).
// Prices here are generated estimates, not live airline fares.

export type CityCode = { city: string; code: string };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Flight = Record<string, any>;

export function extractCityAndCode(str: string): CityCode {
  if (!str) return { city: '', code: '' };
  const match = str.match(/\(([A-Z]{3})\)/i);
  const code = match ? match[1].toUpperCase() : '';
  const city = str.replace(/\([A-Z]{3}\)/i, '').trim();
  return { city: city || str.trim(), code: code || (city.slice(0, 3).toUpperCase()) };
}

// Generate realistic luxury consolidator flights dynamically for any route
export function generateDynamicLuxuryFlights(fromInfo: CityCode, toInfo: CityCode, cabinClass: string, departDate: string, returnDate: string): Flight[] {
  const isJeddah = toInfo.code === 'JED' || /makkah|mecca|medina|jeddah|umrah|hajj/i.test(toInfo.city);
  const isDubai = toInfo.code === 'DXB' || /dubai/i.test(toInfo.city);
  const isLondon = toInfo.code === 'LHR' || /london/i.test(toInfo.city);
  const isSingapore = toInfo.code === 'SIN' || /singapore/i.test(toInfo.city);
  const isUS = ['JFK', 'SFO', 'LAX', 'ORD'].includes(toInfo.code) || /new york|york|chicago|angeles|francisco/i.test(toInfo.city);

  let baseWholesale = 85000;
  let baseDuration = '8h 30m';
  if (isDubai) { baseWholesale = 48000; baseDuration = '3h 30m'; }
  else if (isSingapore) { baseWholesale = 65000; baseDuration = '5h 45m'; }
  else if (isLondon) { baseWholesale = 135000; baseDuration = '9h 50m'; }
  else if (isUS) { baseWholesale = 210000; baseDuration = '19h 40m'; }
  else if (isJeddah) { baseWholesale = 49900; baseDuration = '5h 30m'; }

  const multiplier = cabinClass === 'First' ? 2.1 : cabinClass === 'Economy' ? 0.32 : 1.0;
  const wholesale = Math.round(baseWholesale * multiplier);
  const retail = Math.round(wholesale * (cabinClass === 'Economy' ? 1.45 : 1.78));

  const templates = [
    {
      airline: 'Emirates',
      airlineCode: 'EK',
      logo: 'https://assets.duffel.com/img/airlines/for-light-background/full-color-logo/EK.svg',
      flightNumber: 'EK ' + Math.floor(500 + Math.random() * 400),
      aircraft: 'Airbus A380-800',
      departTime: '04:30',
      arriveTime: '14:15',
      duration: baseDuration,
      stops: isDubai || isJeddah ? 0 : 1,
      stopDetails: isDubai || isJeddah ? 'Non-stop Direct' : '1 Stop via DXB (1h 50m)',
      priceWholesale: wholesale,
      priceRetail: retail,
      amenities: [
        '180° Lie-Flat Bed with Mattress',
        'Complimentary Luxury Sedan Pickup & Drop',
        'A380 Onboard Lounge & Bar Access',
        'Multi-Course Dining with Fine Wines',
        '40kg Luggage Allowance + Fast-Track Access'
      ]
    },
    {
      airline: 'Qatar Airways',
      airlineCode: 'QR',
      logo: 'https://assets.duffel.com/img/airlines/for-light-background/full-color-logo/QR.svg',
      flightNumber: 'QR ' + Math.floor(550 + Math.random() * 400),
      aircraft: 'Boeing 777-300ER (Qsuite)',
      departTime: '04:10',
      arriveTime: '13:20',
      duration: baseDuration,
      stops: 1,
      stopDetails: '1 Stop via DOH (1h 45m)',
      priceWholesale: Math.round(wholesale * 1.04),
      priceRetail: Math.round(retail * 1.06),
      amenities: [
        'Award-Winning Qsuite with Privacy Door',
        'Complimentary Luxury Sedan Transfer',
        'Dine-on-Demand A La Carte Service',
        'Al Mourjan Business Lounge Access',
        'Diptyque Paris Luxury Amenity Kit'
      ]
    },
    {
      airline: 'Singapore Airlines',
      airlineCode: 'SQ',
      logo: 'https://assets.duffel.com/img/airlines/for-light-background/full-color-logo/SQ.svg',
      flightNumber: 'SQ ' + Math.floor(400 + Math.random() * 300),
      aircraft: 'Airbus A350-900 Ultra Long Haul',
      departTime: '11:45',
      arriveTime: '19:55',
      duration: baseDuration,
      stops: isSingapore ? 0 : 1,
      stopDetails: isSingapore ? 'Non-stop Direct' : '1 Stop via SIN (2h 15m)',
      priceWholesale: Math.round(wholesale * 0.96),
      priceRetail: Math.round(retail * 0.98),
      amenities: [
        'Poltrona Frau Handcrafted Leather Seat',
        'Book the Cook Gourmet Dining Selection',
        'Complimentary Luxury Sedan Pickup',
        'SilverKris Premium Lounge Access',
        'Unlimited High-Speed Onboard Wi-Fi'
      ]
    },
    {
      airline: isJeddah ? 'Saudia' : 'Lufthansa',
      airlineCode: isJeddah ? 'SV' : 'LH',
      logo: isJeddah 
        ? 'https://assets.duffel.com/img/airlines/for-light-background/full-color-logo/SV.svg'
        : 'https://assets.duffel.com/img/airlines/for-light-background/full-color-logo/LH.svg',
      flightNumber: (isJeddah ? 'SV ' : 'LH ') + Math.floor(700 + Math.random() * 200),
      aircraft: isJeddah ? 'Boeing 777-300ER (Hajj/Umrah Fleet)' : 'Boeing 747-8 Intercontinental',
      departTime: '06:45',
      arriveTime: '16:30',
      duration: baseDuration,
      stops: isJeddah ? 0 : 1,
      stopDetails: isJeddah ? 'Direct Non-stop' : '1 Stop via FRA',
      priceWholesale: Math.round(wholesale * 0.92),
      priceRetail: Math.round(retail * 0.95),
      amenities: isJeddah ? [
        'Complimentary 5L Zamzam Water Allowance',
        'Complimentary Luxury Sedan to Makkah/Hotel',
        'Dedicated Onboard Prayer Area',
        'Halal Gourmet Hot Meals',
        'Alfursan VIP Lounge Access'
      ] : [
        'Allegris Lie-Flat Ergonomic Bed',
        'Complimentary Luxury Sedan Transfer',
        'First Class Terminal Access at FRA',
        'Sommelier Curated Wine Cellar',
        'Priority Baggage & Fast Track Clearance'
      ]
    }
  ];

  return templates.map((t, idx) => ({
    id: `${t.airlineCode}-${Math.floor(100 + Math.random() * 900)}`,
    airline: t.airline,
    airlineCode: t.airlineCode,
    logo: t.logo,
    flightNumber: t.flightNumber,
    aircraft: t.aircraft,
    from: fromInfo.code,
    fromCity: fromInfo.city,
    to: toInfo.code,
    toCity: toInfo.city,
    departDate: departDate || '2026-10-15',
    returnDate: returnDate || '',
    departTime: t.departTime,
    arriveTime: t.arriveTime,
    duration: t.duration,
    stops: t.stops,
    stopDetails: t.stopDetails,
    cabinClass: cabinClass || 'Business',
    businessRetail: t.priceRetail,
    businessWholesale: t.priceWholesale,
    firstRetail: Math.round(t.priceRetail * 1.8),
    firstWholesale: Math.round(t.priceWholesale * 1.8),
    economyRetail: Math.round(t.priceRetail * 0.35),
    economyWholesale: Math.round(t.priceWholesale * 0.35),
    savingsPercentage: Math.round((1 - (t.priceWholesale / t.priceRetail)) * 100),
    amenities: t.amenities
  }));
}
