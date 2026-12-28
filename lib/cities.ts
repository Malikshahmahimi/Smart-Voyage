// City flight pages:
//   Business Class:  /business-class-flights and /business-class-flights/<slug>
//   Economy:         /economy/flights and /economy/flights/<slug>
// Every page has its own text. Don't add a city by copying another one and swapping the name: Google treats
// near-identical city pages as spam ("doorway pages").
//
// ROUTES lists airlines with non-stop flights, checked against the airports' published route tables in
// December 2026. Update ROUTES_CHECKED when you check them again.

export const ROUTES_CHECKED = 'December 2026';

type Airport = { city: string; name: string; lat: number; lng: number };
export const AIRPORTS: Record<string, Airport> = {
  BOM: { city: 'Mumbai', name: 'Chhatrapati Shivaji Maharaj International', lat: 19.09, lng: 72.87 },
  DEL: { city: 'Delhi', name: 'Indira Gandhi International', lat: 28.57, lng: 77.1 },
  BLR: { city: 'Bengaluru', name: 'Kempegowda International', lat: 13.2, lng: 77.71 },
  HYD: { city: 'Hyderabad', name: 'Rajiv Gandhi International', lat: 17.24, lng: 78.43 },
  MAA: { city: 'Chennai', name: 'Chennai International', lat: 12.99, lng: 80.17 },
  CCU: { city: 'Kolkata', name: 'Netaji Subhas Chandra Bose International', lat: 22.65, lng: 88.45 },
  COK: { city: 'Kochi', name: 'Cochin International', lat: 10.15, lng: 76.4 },
  GOI: { city: 'Goa', name: 'Dabolim', lat: 15.38, lng: 73.83 },
  AUH: { city: 'Abu Dhabi', name: 'Zayed International', lat: 24.43, lng: 54.65 },
  DOH: { city: 'Doha', name: 'Hamad International', lat: 25.27, lng: 51.61 },
  MCT: { city: 'Muscat', name: 'Muscat International', lat: 23.59, lng: 58.28 },
  DXB: { city: 'Dubai', name: 'Dubai International', lat: 25.25, lng: 55.36 },
  SIN: { city: 'Singapore', name: 'Changi', lat: 1.36, lng: 103.99 },
  BKK: { city: 'Bangkok', name: 'Suvarnabhumi', lat: 13.69, lng: 100.75 },
  LHR: { city: 'London', name: 'Heathrow', lat: 51.47, lng: -0.45 },
  FRA: { city: 'Frankfurt', name: 'Frankfurt', lat: 50.03, lng: 8.57 },
  JFK: { city: 'New York', name: 'John F. Kennedy International', lat: 40.64, lng: -73.78 },
};

const AI = 'Air India', IX = 'Air India Express', QP = 'Akasa Air', E6 = 'IndiGo', SG = 'SpiceJet', EY = 'Etihad Airways', QR = 'Qatar Airways';
const WY = 'Oman Air', OV = 'SalamAir', EK = 'Emirates', FZ = 'flydubai', SQ = 'Singapore Airlines', BA = 'British Airways', VS = 'Virgin Atlantic';
const LH = 'Lufthansa', TG = 'Thai Airways', G9 = 'Air Arabia Abu Dhabi', VZ = 'Thai VietJet Air', TR = 'Scoot', AA = 'American Airlines';

/** Airlines on this list have a Business Class cabin on international flights. */
const BUSINESS = new Set([AI, EY, QR, WY, EK, FZ, SQ, BA, VS, LH, TG, AA]);
/** Routes where IndiGo's own announcements confirm its Stretch business seats. Add more once checked. */
const STRETCH = new Set(['BOM-DEL', 'DEL-BLR']);

const ROUTES: Record<string, string[]> = {
  'BOM-DEL': [AI, E6, IX, QP, SG], 'BOM-BLR': [AI, E6, IX, QP, SG], 'DEL-BLR': [AI, E6, IX, QP, SG],
  'BOM-HYD': [AI, E6, IX, SG], 'BOM-MAA': [AI, E6, QP, SG], 'BOM-CCU': [AI, E6, QP, SG], 'BOM-COK': [AI, E6], 'BOM-GOI': [AI, E6, IX],
  'DEL-HYD': [AI, E6], 'DEL-MAA': [AI, E6], 'DEL-CCU': [AI, E6, QP, SG], 'DEL-COK': [AI], 'DEL-GOI': [AI, E6, IX],
  'BLR-HYD': [E6, IX], 'BLR-MAA': [E6, IX, QP, SG], 'BLR-CCU': [E6, IX, QP, SG], 'BLR-COK': [E6, IX, QP], 'BLR-GOI': [E6, IX],
  'BOM-AUH': [EY, E6, IX, G9], 'DEL-AUH': [EY, IX], 'BLR-AUH': [EY, E6, IX, QP], 'HYD-AUH': [EY, E6, IX], 'MAA-AUH': [EY, E6, QP, G9], 'CCU-AUH': [EY, G9], 'COK-AUH': [EY, E6, IX],
  'BOM-DOH': [QR, AI, E6, QP], 'DEL-DOH': [QR, AI, E6], 'BLR-DOH': [QR, E6], 'HYD-DOH': [QR, E6], 'MAA-DOH': [QR, E6], 'CCU-DOH': [QR], 'COK-DOH': [QR, E6, IX],
  'BOM-MCT': [WY, E6, OV, IX], 'DEL-MCT': [WY], 'BLR-MCT': [WY, OV], 'HYD-MCT': [WY, OV, E6], 'MAA-MCT': [WY, OV, E6], 'COK-MCT': [WY, E6, IX],
  'AUH-DOH': [EY, QR], 'AUH-MCT': [EY, WY], 'DOH-MCT': [QR, WY, OV],
  'BOM-DXB': [EK, AI, FZ, E6, IX, SG], 'DEL-DXB': [EK, AI, FZ, E6], 'BLR-DXB': [EK, E6, IX], 'HYD-DXB': [EK, FZ, E6, IX], 'MAA-DXB': [EK, E6], 'CCU-DXB': [EK, FZ], 'COK-DXB': [EK, FZ, E6, IX, QP, SG], 'GOI-DXB': [IX],
  'BOM-SIN': [SQ, AI, E6], 'DEL-SIN': [SQ, AI, E6], 'BLR-SIN': [SQ, E6], 'HYD-SIN': [SQ, E6], 'MAA-SIN': [SQ, E6, IX, TR], 'CCU-SIN': [SQ, E6], 'COK-SIN': [SQ], 'AUH-SIN': [EY], 'DOH-SIN': [QR], 'MCT-SIN': [WY],
  'BOM-BKK': [TG, AI, E6, VZ], 'DEL-BKK': [TG, AI, E6], 'BLR-BKK': [TG, E6, IX], 'HYD-BKK': [TG, E6], 'MAA-BKK': [TG, E6], 'CCU-BKK': [TG, E6, VZ],
  'BOM-LHR': [AI, BA, VS], 'DEL-LHR': [AI, BA, VS], 'BLR-LHR': [AI, BA, VS], 'HYD-LHR': [BA], 'MAA-LHR': [BA], 'AUH-LHR': [EY, BA], 'DOH-LHR': [QR, BA], 'MCT-LHR': [WY],
  'BOM-FRA': [LH, AI], 'DEL-FRA': [LH, AI], 'BLR-FRA': [LH], 'BOM-JFK': [AI], 'DEL-JFK': [AI, AA], 'AUH-JFK': [EY], 'DOH-JFK': [QR],
};

export type CityRoute = { code: string; city: string; airlines: string[]; time: string };

/** Rough non-stop flying time from the distance, to the nearest quarter of an hour. */
function flyingTime(a: Airport, b: Airport): string {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  const km = 12742 * Math.asin(Math.sqrt(h));
  const quarters = Math.round((km / 800 + 0.6) * 4);
  const m = (quarters % 4) * 15;
  return `${Math.floor(quarters / 4)} h${m ? ` ${m} m` : ''}`;
}

/** Non-stop routes of a city, in the order of `codes`; for Business only airlines with that cabin. */
export function cityRoutes(code: string, codes: string[], kind: CityKind): CityRoute[] {
  return codes.flatMap(to => {
    const key = ROUTES[`${code}-${to}`] ? `${code}-${to}` : `${to}-${code}`;
    const all = ROUTES[key] || [];
    const airlines = kind === 'business' ? all.filter(a => BUSINESS.has(a)) : all;
    if (kind === 'business' && STRETCH.has(key)) airlines.push('IndiGo (Stretch)');
    return airlines.length ? [{ code: to, city: AIRPORTS[to].city, airlines, time: flyingTime(AIRPORTS[code], AIRPORTS[to]) }] : [];
  });
}

export type CityKind = 'business' | 'economy';
export type CityPage = {
  slug: string;
  code: string;
  image: string;
  intro: string;
  /** Which non-stop routes to list, most important first. */
  routes: string[];
  choose: string;
  airport: string[];
  faqs: { q: string; a: string }[];
};

export const HUB_PATH: Record<CityKind, string> = { business: '/business-class-flights', economy: '/economy/flights' };
export const cityPath = (kind: CityKind, slug: string) => `${HUB_PATH[kind]}/${slug}`;
const img = (n: string) => `/images/opt/${n}-full.webp`;

const BUSINESS_CITIES: CityPage[] = [
  {
    slug: 'abu-dhabi', code: 'AUH', image: img('premium-hero-bg'),
    intro: 'Etihad Airways is based in Abu Dhabi and flies there non-stop from Mumbai, Delhi and Bengaluru with a Business Class cabin on each route. It is a short flight from India, so the timing and the aircraft matter as much as the fare. We compare both for you and an agent confirms the live price on a call.',
    routes: ['BOM', 'DEL', 'BLR', 'DOH', 'MCT', 'LHR', 'JFK', 'SIN'],
    choose: 'Etihad is the natural choice, as the main airline with Business Class on non-stop flights between India and Abu Dhabi. Ask us which aircraft is on your date: wide-body aircraft have a fully flat bed, while smaller ones have a wide recliner. If your dates are flexible, also compare flying to Dubai with Emirates or Air India and going on to Abu Dhabi by road.',
    airport: [
      'All airlines use Terminal A at Zayed International Airport, so there is no terminal change when you connect.',
      'Etihad passengers going on to the United States clear US immigration in Abu Dhabi, before the flight, and land as domestic arrivals.',
      'The airport is outside the city; allow about half an hour by car to the centre.',
    ],
    faqs: [
      { q: 'Which airline has Business Class from India to Abu Dhabi non-stop?', a: 'Etihad Airways, from Mumbai, Delhi and Bengaluru. IndiGo, Air India Express and Akasa Air also fly some of these routes, but mainly sell economy seats on them.' },
      { q: 'Is Business Class worth it on such a short flight?', a: 'It is most useful for night flights, for extra baggage, and when you connect in Abu Dhabi to a long flight to Europe or the US. For a short day trip, compare it with an economy fare that includes extra baggage first.' },
      { q: 'Can I use Abu Dhabi as a stop on the way to the US?', a: 'Yes. Etihad flies on to New York, and you complete US immigration in Abu Dhabi before boarding, which saves time on arrival.' },
    ],
  },
  {
    slug: 'mumbai', code: 'BOM', image: img('premium-hero-bg'),
    intro: 'Mumbai is our home city and one of the best places in India to buy Business Class: Gulf, Asian and European airlines all compete on non-stop flights from here. Smart Voyage is based in Jogeshwari West, a short drive from the airport. Tell us your route and dates, and an agent calls you back with live fares.',
    routes: ['LHR', 'DXB', 'SIN', 'DOH', 'AUH', 'MCT', 'BKK', 'FRA', 'JFK', 'DEL', 'BLR'],
    choose: 'For London you can choose between three airlines non-stop, so fares move often and it pays to compare. For the rest of Europe and the US, one stop in Doha, Abu Dhabi, Dubai or Muscat is often cheaper than flying non-stop, and breaks the journey in two. Air India is the non-stop option to New York.',
    airport: [
      'International flights leave from Terminal 2 (Sahar, Andheri East). Some domestic low-cost flights use Terminal 1 (Santacruz), so check before you connect.',
      'The two terminals are separate buildings with a road transfer between them.',
      'Navi Mumbai has its own airport now. Make sure your ticket says BOM or NMI, because they are far apart by road.',
    ],
    faqs: [
      { q: 'Which airlines fly Business Class non-stop from Mumbai to London?', a: 'Air India, British Airways and Virgin Atlantic (which calls the cabin Upper Class).' },
      { q: 'How can I get a lower Business Class fare from Mumbai?', a: 'Compare one-stop flights through Doha, Abu Dhabi, Dubai or Muscat with the non-stop fare, stay flexible by a few days, and avoid school holidays, Diwali and late December. We check these options for you in one call.' },
      { q: 'Where is Smart Voyage in Mumbai?', a: 'At Pearl Platinum, Ajit Glass, Oshiwara Garden Road, Jogeshwari (West), Mumbai 400102. You can also book entirely by phone or WhatsApp.' },
    ],
  },
  {
    slug: 'delhi', code: 'DEL', image: img('delhi'),
    intro: 'Delhi has India’s widest choice of long non-stop flights, which is where a flat bed makes the biggest difference. Air India flies to New York and London from here, and European, Gulf and Asian airlines give you plenty of alternatives. We book Delhi departures by phone and WhatsApp, with tickets sent to you online.',
    routes: ['LHR', 'JFK', 'FRA', 'DXB', 'DOH', 'AUH', 'MCT', 'SIN', 'BKK', 'BOM', 'BLR'],
    choose: 'On the longest flights, put the seat before the airline’s name: ask us whether your aircraft has a flat bed with direct access to the aisle. For New York you can fly non-stop with Air India or American Airlines. For the Gulf, Qatar Airways, Etihad, Emirates and Oman Air all have a Business cabin.',
    airport: [
      'International flights and Air India’s domestic flights use Terminal 3, so an Air India connection stays in one building.',
      'Terminals 1 and 2 handle domestic low-cost flights. Leave extra time if you change from one of these to Terminal 3.',
      'Winter fog, usually from late December to January, delays early-morning flights. A later departure is safer if you have a tight connection.',
    ],
    faqs: [
      { q: 'Can I fly Business Class non-stop from Delhi to New York?', a: 'Yes, Air India and American Airlines both fly from Delhi to New York JFK without a stop.' },
      { q: 'Does winter fog affect Business Class flights from Delhi?', a: 'Yes, fog affects every cabin. In late December and January we suggest a daytime departure, or keeping all flights on one ticket so the airline has to rebook you if you miss a connection.' },
      { q: 'Do I need to visit an office to book from Delhi?', a: 'No. Our office is in Mumbai, and we handle Delhi bookings by phone and WhatsApp. Your e-ticket comes by WhatsApp and email.' },
    ],
  },
  {
    slug: 'doha', code: 'DOH', image: img('premium-hero-bg'),
    intro: 'Doha is the home of Qatar Airways, whose Business Class is among the best known in the world. You can fly there non-stop from Mumbai, Delhi and Bengaluru, either to stay or to connect to Europe, Africa and the Americas. We compare the direct fare with a ticket through to your final city.',
    routes: ['BOM', 'DEL', 'BLR', 'AUH', 'MCT', 'LHR', 'JFK', 'SIN'],
    choose: 'Qatar Airways has the most choice. Qsuite, its private suite with a door, is only on some aircraft, so ask us to check your exact flight before you pay for it. Air India also has Business Class to Doha from Mumbai and Delhi, which is worth comparing if you are only going to Doha.',
    airport: [
      'Every airline uses the same terminal at Hamad International Airport, which makes connections simple.',
      'Qatar Airways runs the Al Mourjan Business Class lounge here. Some of the lowest Business fares leave lounge access out, so check before you buy.',
      'The Doha Metro Red Line runs from the airport into the city.',
    ],
    faqs: [
      { q: 'Do all Qatar Airways flights from India have Qsuite?', a: 'No. It depends on the aircraft, and airlines can change aircraft at short notice. Tell us it matters to you and we look for flights planned with it.' },
      { q: 'Is it cheaper to fly to Europe through Doha?', a: 'Often, compared with a non-stop flight, but not always. We price both on your dates so you can see the difference.' },
      { q: 'Which Indian cities have non-stop flights to Doha?', a: 'Many, including Mumbai, Delhi, Bengaluru, Hyderabad, Chennai, Kolkata and Kochi. Qatar Airways flies from all of these.' },
    ],
  },
  {
    slug: 'bengaluru', code: 'BLR', image: img('hero-bg'),
    intro: 'Bengaluru (Bangalore) has non-stop Business Class to London, Frankfurt, Singapore and the main Gulf hubs, which suits the city’s many work trips. We help company travellers and families alike, and compare the options for your exact dates.',
    routes: ['LHR', 'FRA', 'SIN', 'DXB', 'DOH', 'AUH', 'MCT', 'BKK', 'BOM', 'DEL'],
    choose: 'For London there are three non-stop airlines: Air India, British Airways and Virgin Atlantic. Lufthansa flies direct to Frankfurt, a good base for the rest of Europe. For the US, one stop through London, Frankfurt, Doha, Abu Dhabi or Dubai usually works best from Bengaluru.',
    airport: [
      'All international flights use Terminal 2, and so do Air India’s domestic flights. Terminal 1 is for domestic flights only.',
      'Kempegowda International Airport is in Devanahalli, far north of the city. From Electronic City or Whitefield, plan for heavy traffic.',
      'The airport’s own lounges are called 080, after the city’s dialling code.',
    ],
    faqs: [
      { q: 'Which airlines fly Business Class from Bangalore to London?', a: 'Air India, British Airways and Virgin Atlantic fly non-stop to Heathrow. Qatar Airways, Etihad and Emirates offer one-stop options.' },
      { q: 'Is there a non-stop Business Class flight from Bengaluru to Doha?', a: 'Yes, with Qatar Airways. IndiGo also flies the route, mainly in economy.' },
      { q: 'Can you invoice my company for a Business Class ticket?', a: 'Tell the agent on your call that it is a company booking, and give your billing details before the ticket is issued so that the invoice is made out correctly.' },
    ],
  },
  {
    slug: 'muscat', code: 'MCT', image: img('muscat'),
    intro: 'Muscat is one of the shortest international Business Class trips from India. Oman Air flies there non-stop from Mumbai, Delhi and Bengaluru, and goes on to London, Frankfurt, Bangkok and Singapore. It is a calmer place to connect than the bigger Gulf hubs, and worth including when you compare fares.',
    routes: ['BOM', 'DEL', 'BLR', 'DOH', 'AUH', 'LHR'],
    choose: 'Oman Air is the main airline with Business Class on the non-stop India routes. IndiGo, SalamAir and Air India Express fly from Mumbai too, but as low-cost airlines. If you are flying on to Europe, compare Oman Air’s through fare with Qatar Airways and Etihad on the same dates.',
    airport: [
      'Muscat International has one main passenger terminal, with short walks between check-in, security and the gates.',
      'The airport is on the coast at Seeb, west of the old city. Taxis are metered.',
      'Salalah, popular in the green khareef season from late June to September, is a separate domestic flight from here.',
    ],
    faqs: [
      { q: 'Who flies Business Class from Mumbai to Muscat?', a: 'Oman Air flies the route non-stop with a Business cabin. The flight takes a little over two hours.' },
      { q: 'Is Muscat a good place to connect to Europe?', a: 'Yes, if the timings suit you. Oman Air flies on to London and Frankfurt, and the airport is small and easy to change planes in.' },
      { q: 'When is the best time to visit Muscat?', a: 'November to March, when days are warm and evenings are mild. Summer is very hot, but fares and hotels are often lower.' },
    ],
  },
];

const ECONOMY_CITIES: CityPage[] = [
  {
    slug: 'mumbai', code: 'BOM', image: img('hero-bg'),
    intro: 'Mumbai is our home city, and most of our lowest economy fares start here: Delhi, Goa and Kochi for short trips, Dubai and Muscat for a first trip abroad. Send us your dates and we compare full-service and low-cost airlines, with baggage counted in.',
    routes: ['DEL', 'BLR', 'GOI', 'HYD', 'COK', 'CCU', 'MAA', 'DXB', 'MCT', 'AUH', 'DOH', 'BKK', 'SIN', 'LHR'],
    choose: 'On Mumbai–Delhi and Mumbai–Bengaluru there are so many flights that the time of day decides the price; early-morning and late-night departures are usually cheapest. On Gulf routes, add up the ticket and the bag: a full-service fare can beat a low-cost one with 30 kg added.',
    airport: ['International flights use Terminal 2. Some Akasa Air, IndiGo and SpiceJet domestic flights use Terminal 1.', 'Navi Mumbai airport (NMI) has domestic flights too, often handier from Navi Mumbai, Thane or Pune side.'],
    faqs: [
      { q: 'What are the cheapest international flights from Mumbai?', a: 'Short Gulf routes such as Dubai, Abu Dhabi and Muscat usually have the lowest fares, because many airlines compete on them.' },
      { q: 'Should I fly from BOM or Navi Mumbai?', a: 'Compare both for domestic trips. For international flights, the old airport (BOM) still has far more choice.' },
    ],
  },
  {
    slug: 'delhi', code: 'DEL', image: img('delhi'),
    intro: 'Delhi connects to almost every airport in India, so it is the easiest starting point for the hills, the north-east and the big metros. It is also well placed for cheap flights to Bangkok, Dubai and Singapore. We check low-cost and full-service airlines together.',
    routes: ['BOM', 'BLR', 'CCU', 'GOI', 'HYD', 'MAA', 'COK', 'DXB', 'BKK', 'SIN', 'DOH', 'AUH', 'MCT', 'LHR'],
    choose: 'If you are travelling between mid-December and January, pay a little more for a midday flight: morning fog delays are common, and a missed connection costs more than you save. For Goa and Kerala, book holiday weekends well ahead.',
    airport: ['Terminal 3 handles all international flights and Air India. Terminals 1 and 2 handle domestic low-cost flights, so check your ticket.', 'The Airport Express metro runs from New Delhi railway station to Terminal 3.'],
    faqs: [
      { q: 'Which terminal does my low-cost flight use in Delhi?', a: 'It can be Terminal 1, 2 or 3, and airlines move flights between them. Check your booking the day before you fly.' },
      { q: 'When are flights from Delhi most expensive?', a: 'Around Diwali, Christmas and New Year, long weekends and the May–June school holidays.' },
    ],
  },
  {
    slug: 'bengaluru', code: 'BLR', image: img('hero-bg'),
    intro: 'From Bengaluru (Bangalore), Friday evening and Sunday night flights fill first, because half the city flies home for the weekend. Moving by a few hours often saves more than changing airline. We find those gaps for you on domestic and international routes.',
    routes: ['BOM', 'DEL', 'HYD', 'MAA', 'CCU', 'COK', 'GOI', 'DXB', 'AUH', 'DOH', 'MCT', 'SIN', 'BKK', 'LHR'],
    choose: 'Akasa Air, IndiGo and Air India Express all fly widely from Bengaluru, so there is usually a low-cost choice. For Chennai, Hyderabad and Kochi, compare the train or bus as well: the airport is far from the south of the city.',
    airport: ['International flights, Air India and Air India Express use Terminal 2. Other domestic flights mostly use Terminal 1.', 'Allow two hours or more to reach the airport from Electronic City at busy times.'],
    faqs: [
      { q: 'Which day is cheapest to fly from Bangalore?', a: 'Tuesday, Wednesday and Saturday afternoon are often lower than Friday evening or Sunday night.' },
      { q: 'Can I fly direct from Bengaluru to Bangkok?', a: 'Yes. Thai Airways, IndiGo and Air India Express fly to Suvarnabhumi, and some low-cost Thai airlines use Don Mueang.' },
    ],
  },
  {
    slug: 'hyderabad', code: 'HYD', image: img('hero-bg'),
    intro: 'Hyderabad sits in the middle of the country, so most Indian metros are under two and a half hours away. It also has strong Gulf links for families and workers, with several airlines to Dubai, Abu Dhabi and Muscat. We compare the total price, bags included.',
    routes: ['BOM', 'DEL', 'BLR', 'DXB', 'AUH', 'DOH', 'MCT', 'BKK', 'SIN', 'LHR'],
    choose: 'For the Gulf, check the baggage allowance first; it changes the real price more than anything else. For Europe and North America, a Gulf connection usually gives more choice than going through Delhi or Mumbai.',
    airport: ['One terminal serves both domestic and international flights, so connections are easy.', 'The airport is at Shamshabad. The PVNR Expressway is the quickest way from Mehdipatnam, and the Outer Ring Road from Gachibowli.'],
    faqs: [
      { q: 'Which airlines fly direct from Hyderabad to Dubai?', a: 'Emirates, flydubai, IndiGo and Air India Express.' },
      { q: 'Is there a direct flight from Hyderabad to London?', a: 'Yes, British Airways flies to Heathrow. One-stop flights through the Gulf are often cheaper.' },
    ],
  },
  {
    slug: 'chennai', code: 'MAA', image: img('hero-bg'),
    intro: 'Chennai is the south’s gateway to South-East Asia, with a wide choice of airlines to Singapore, including low-cost ones. Gulf routes are busy too. We look at fares, bags and arrival times together, so a cheap ticket does not land you at 3 am without a plan.',
    routes: ['SIN', 'BKK', 'DXB', 'AUH', 'DOH', 'MCT', 'BOM', 'DEL', 'BLR', 'LHR'],
    choose: 'For Singapore you can choose between Singapore Airlines, IndiGo, Air India Express and Scoot. Pick a low-cost airline for a light trip, and full service if you need meals and a bigger bag. Pongal and the December music season push domestic fares up.',
    airport: ['The metro stops right at the airport, which makes it one of the easiest in India to reach.', 'Domestic and international terminals are next to each other on GST Road.'],
    faqs: [
      { q: 'What is the cheapest way to fly from Chennai to Singapore?', a: 'Usually a low-cost airline such as Scoot, IndiGo or Air India Express with cabin baggage only. Add a checked bag and compare again before you choose.' },
      { q: 'When do Chennai fares go up?', a: 'Around Pongal in January, summer holidays in April and May, and late December.' },
    ],
  },
  {
    slug: 'kolkata', code: 'CCU', image: img('hero-bg'),
    intro: 'Kolkata is the closest big Indian city to Bangkok, so Thailand is often as cheap as a domestic trip. It is also the base for the north-east and the Andamans. We plan around Durga Puja early, because that is when the city’s fares climb the most.',
    routes: ['BKK', 'DEL', 'BOM', 'BLR', 'SIN', 'DXB', 'DOH', 'AUH'],
    choose: 'For Bangkok, compare Suvarnabhumi and Don Mueang airports; low-cost airlines use both. For Europe, Qatar Airways, Etihad and Emirates give good one-stop options without going through Delhi.',
    airport: ['Domestic and international flights share one integrated terminal at Dum Dum.', 'The airport is close to Salt Lake and New Town, but allow more time during Puja week.'],
    faqs: [
      { q: 'How early should I book flights for Durga Puja?', a: 'Two to three months ahead, in both directions. Flights into Kolkata before Puja and out of it afterwards sell out first.' },
      { q: 'Which airlines fly direct from Kolkata to Bangkok?', a: 'Thai Airways, IndiGo and Thai VietJet Air to Suvarnabhumi, plus Thai AirAsia and Thai Lion Air to Don Mueang.' },
    ],
  },
  {
    slug: 'kochi', code: 'COK', image: img('kerala'),
    intro: 'Kochi (Cochin) is Kerala’s busiest gateway, for visitors heading to Munnar and Alleppey and for families travelling to and from the Gulf. Gulf fares swing sharply around Onam, Christmas and school holidays, so timing is where we save you the most.',
    routes: ['BOM', 'BLR', 'DEL', 'DXB', 'AUH', 'DOH', 'MCT', 'SIN'],
    choose: 'Dubai has the most competition, with six airlines flying non-stop. For southern Kerala, compare Thiruvananthapuram, and for the north, Kozhikode or Kannur: the right airport can save you hours on the road.',
    airport: ['Domestic and international flights use separate terminals next to each other at Nedumbassery.', 'Munnar is about four hours away by road and Alleppey about two.'],
    faqs: [
      { q: 'Which airlines fly direct from Kochi to Dubai?', a: 'Emirates, flydubai, IndiGo, Air India Express, Akasa Air and SpiceJet.' },
      { q: 'When are flights to Kochi cheapest?', a: 'During the monsoon, from June to early August, before Onam bookings start.' },
    ],
  },
  {
    slug: 'goa', code: 'GOI', image: img('hero-bg'),
    intro: 'Goa has two airports, and picking the right one matters as much as the fare. Dabolim suits South Goa and Panjim; Mopa, in the north, is closer to Arambol, Mandrem and Vagator. We compare both and add up the taxi before we suggest a flight.',
    routes: ['BOM', 'DEL', 'BLR', 'DXB'],
    choose: 'From Mumbai, a weekday flight can cost little more than a sleeper bus. From Delhi, fly in on a Sunday or Monday rather than a Friday. The cheapest season is the monsoon; Christmas to New Year is the most expensive week of the year.',
    airport: ['Dabolim (GOI) is in the south near Vasco. Mopa, officially Manohar International (GOX), is near the Maharashtra border.', 'The two are far apart by road, so check which one your return flight leaves from.'],
    faqs: [
      { q: 'Should I fly to Dabolim or Mopa?', a: 'Choose Dabolim for Colva, Palolem and Panjim. Choose Mopa for Arambol, Morjim and Vagator.' },
      { q: 'Are there international flights to Goa?', a: 'A few, mostly from the Gulf. Air India Express flies from Dubai to Dabolim, and Qatar Airways and Oman Air serve Mopa.' },
    ],
  },
  {
    slug: 'dubai', code: 'DXB', image: img('dubai'),
    intro: 'Dubai is the most popular first trip abroad from India, and one of the most competitive routes for airlines. That is good for you: from Mumbai alone, six airlines fly non-stop. We compare the full cost, including bags, seats and arrival time.',
    routes: ['BOM', 'DEL', 'BLR', 'HYD', 'COK', 'MAA', 'CCU', 'GOI'],
    choose: 'Low-cost airlines win if you travel with cabin baggage. With a family and suitcases, compare Emirates or Air India, because a bigger allowance is included. Fares are lowest in the hot months from May to September.',
    airport: ['Emirates uses Terminal 3 and flydubai mostly Terminal 2; other airlines mainly use Terminal 1.', 'The metro serves Terminals 1 and 3, but does not run all night. Plan a taxi for late arrivals.'],
    faqs: [
      { q: 'Which Indian cities have direct flights to Dubai?', a: 'Most large ones, including Mumbai, Delhi, Bengaluru, Hyderabad, Chennai, Kolkata, Kochi and Goa.' },
      { q: 'What is the cheapest month to fly to Dubai?', a: 'Usually between May and September, outside Eid and the start of school holidays. It is very hot then, but hotels are cheaper as well.' },
    ],
  },
  {
    slug: 'abu-dhabi', code: 'AUH', image: img('dubai'),
    intro: 'Abu Dhabi can be the cheaper way into the UAE. Low-cost and full-service airlines fly there from across India, and Dubai is about an hour and a half away by road. We price both airports side by side before you decide.',
    routes: ['BOM', 'BLR', 'HYD', 'MAA', 'COK', 'DEL', 'CCU'],
    choose: 'Etihad flies from all the cities below, with IndiGo, Akasa Air, Air India Express or Air Arabia Abu Dhabi as low-cost choices on many of them. If you are visiting Yas Island or the Sheikh Zayed Grand Mosque, landing here saves you a long transfer.',
    airport: ['All airlines use Terminal A.', 'Yas Island is only a short drive from the airport, closer than the city centre.'],
    faqs: [
      { q: 'Is it cheaper to fly to Abu Dhabi or Dubai?', a: 'It changes by date. Dubai has more flights, but Abu Dhabi is often lower on low-cost airlines. Add the cost of the road transfer when you compare.' },
      { q: 'Which low-cost airlines fly to Abu Dhabi from India?', a: 'IndiGo, Air India Express, Akasa Air and Air Arabia Abu Dhabi, depending on the city.' },
    ],
  },
  {
    slug: 'doha', code: 'DOH', image: img('hero-bg'),
    intro: 'Doha works well as a long weekend or as a stop on the way to Europe. Qatar Airways flies from many Indian cities, and low-cost airlines now compete with it from the metros. We compare a simple return with a stopover on the same ticket.',
    routes: ['BOM', 'DEL', 'BLR', 'HYD', 'MAA', 'COK', 'CCU'],
    choose: 'From Mumbai you have four airlines to choose from, including Akasa Air and IndiGo. From Kolkata, Qatar Airways is the non-stop option. If you are flying to Europe or the US anyway, ask about adding a night or two in Doha.',
    airport: ['Hamad International has one terminal and a metro station on the Red Line.', 'Souq Waqif and the Museum of Islamic Art are both easy to reach on a short stop.'],
    faqs: [
      { q: 'Which low-cost airlines fly to Doha from India?', a: 'IndiGo from several cities, Akasa Air from Mumbai and Air India Express from Kochi.' },
      { q: 'When is Doha cheapest to visit?', a: 'In summer, when it is very hot. For good weather at a fair price, look at November or early March.' },
    ],
  },
  {
    slug: 'muscat', code: 'MCT', image: img('muscat'),
    intro: 'Muscat is quieter than Dubai and just as close, with beaches, mountains and forts in one trip. SalamAir and IndiGo keep fares low, while Oman Air includes more in the ticket. We help you choose the one that costs less overall.',
    routes: ['BOM', 'HYD', 'MAA', 'COK', 'BLR', 'DEL'],
    choose: 'Mumbai has the widest choice, with four airlines flying non-stop. From Delhi, Oman Air is the main direct option. Nizwa, the wadis and the desert need a car or a tour, so set aside at least four days.',
    airport: ['One main passenger terminal handles all flights.', 'Mwasalat city buses and metered taxis connect the airport with Ruwi and Muttrah.'],
    faqs: [
      { q: 'What is the cheapest airline to Muscat from Mumbai?', a: 'Often SalamAir, IndiGo or Air India Express for a light bag. Oman Air can work out better with checked baggage.' },
      { q: 'How many days do I need in Oman?', a: 'Three days for Muscat itself, or five to six if you add Nizwa, Wadi Shab and a night in the desert.' },
    ],
  },
  {
    slug: 'singapore', code: 'SIN', image: img('singapore'),
    intro: 'Singapore is an easy family trip: clean, safe and simple to get around. Singapore Airlines flies from all the main Indian metros, and IndiGo, Scoot and Air India Express bring the price down on some routes. We match flights to your hotel check-in time as well as your budget.',
    routes: ['MAA', 'BOM', 'DEL', 'BLR', 'HYD', 'CCU', 'COK'],
    choose: 'Chennai has the most airlines and the shortest flight. Overnight flights save a hotel night but arrive before check-in, so a late-morning arrival is easier with children. June, December and the September race weekend are the dearest times.',
    airport: ['Changi has four terminals. Terminals 1, 2 and 3 are linked by a free train.', 'Jewel, with its indoor waterfall, is next to Terminal 1 and worth a visit before you fly home.'],
    faqs: [
      { q: 'Which Indian city has the cheapest flights to Singapore?', a: 'Often Chennai, because it is close and four airlines compete there. Kolkata is another good one to check.' },
      { q: 'Can I combine Singapore with Malaysia or Bali?', a: 'Yes. Fly into one and home from the other. We can put it on one ticket so you do not have to come back to Singapore.' },
    ],
  },
  {
    slug: 'bangkok', code: 'BKK', image: img('hero-bg'),
    intro: 'Bangkok is the starting point for Pattaya, Phuket and Krabi, and often the cheapest holiday flight out of India. The trick is knowing which of its two airports you land at, and whether your bag is included. We check both before you pay.',
    routes: ['CCU', 'MAA', 'BLR', 'HYD', 'DEL', 'BOM'],
    choose: 'Thai Airways and Air India include a checked bag on most fares; IndiGo and the low-cost Thai airlines often charge for one. Kolkata has the shortest flight. If you are going straight to the islands, ask about a through ticket to Phuket or Krabi.',
    airport: ['Full-service airlines and IndiGo use Suvarnabhumi (BKK). Thai AirAsia and Thai Lion Air use Don Mueang (DMK).', 'The airports are on opposite sides of the city. Leave at least five hours if you must change between them.'],
    faqs: [
      { q: 'What is the difference between BKK and DMK airports?', a: 'BKK is Suvarnabhumi, the main airport, with a rail link to the city. DMK is Don Mueang, used mostly by low-cost airlines.' },
      { q: 'When is the best time to fly to Bangkok?', a: 'November to February has the best weather and higher fares. May to October is cheaper, with short, heavy showers.' },
    ],
  },
  {
    slug: 'london', code: 'LHR', image: img('london'),
    intro: 'London is a long flight, so the cheapest ticket is not always the best one. A non-stop flight saves half a day; one stop in the Gulf can save real money. We show you both, with total travel time, so you can decide what those hours are worth.',
    routes: ['BOM', 'DEL', 'BLR', 'HYD', 'MAA'],
    choose: 'Mumbai, Delhi and Bengaluru each have three airlines non-stop: Air India, British Airways and Virgin Atlantic. From Hyderabad and Chennai, British Airways flies direct. Students should ask for a student fare, which often includes an extra bag.',
    airport: ['Heathrow has four working terminals; Virgin Atlantic uses Terminal 3 and British Airways mainly Terminal 5.', 'The Elizabeth line and the Piccadilly line both run into central London and cost much less than a taxi.'],
    faqs: [
      { q: 'When are flights from India to London cheapest?', a: 'Usually from mid-January to March and in November. Summer, late August to September when students travel, and Christmas are the most expensive.' },
      { q: 'Is a one-stop flight to London worth it?', a: 'It can be, if the stop is two to four hours and all flights are on one ticket. Avoid separate tickets: if the first flight is late, you may lose the second.' },
    ],
  },
];

export const getCities = (kind: CityKind) => (kind === 'business' ? BUSINESS_CITIES : ECONOMY_CITIES);
export const getCity = (kind: CityKind, slug: string) => getCities(kind).find(c => c.slug === slug) || null;
export const cityName = (c: CityPage) => AIRPORTS[c.code].city;
/** Indian and international cities, for grouped lists. */
export const isIndian = (c: CityPage) => ['BOM', 'DEL', 'BLR', 'HYD', 'MAA', 'CCU', 'COK', 'GOI'].includes(c.code);
