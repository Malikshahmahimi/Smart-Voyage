const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const FLIGHTS_FILE = path.join(ROOT, 'data', 'flights.json');
const BOOKINGS_FILE = path.join(ROOT, 'data', 'bookings.json');

// --- Admin Authentication ---
// Set ADMIN_PASSWORD in the environment. If it is missing, the admin API stays locked.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
// Tokens are signed with this secret. If ADMIN_TOKEN_SECRET is not set, a random one is
// generated at startup, which means admins must log in again after every server restart.
const TOKEN_SECRET = process.env.ADMIN_TOKEN_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours
const LOGIN_MAX_FAILURES = 5;
const LOGIN_LOCKOUT_MS = 15 * 60 * 1000;
const loginFailures = new Map(); // ip -> { count, firstAt }

const VALID_STATUSES = ['new', 'contacted', 'quoted', 'ticketed', 'sedan_dispatched', 'completed'];

if (!ADMIN_PASSWORD) {
  console.warn('WARNING: ADMIN_PASSWORD is not set. The admin API is disabled until you set it.');
}

function safeEqual(a, b) {
  // Hash both sides so lengths match, then compare in constant time
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function signToken(expiresAt) {
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(String(expiresAt)).digest('hex');
  return `${expiresAt}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string') return false;
  const [expStr, sig] = token.split('.');
  const expiresAt = Number(expStr);
  if (!expiresAt || !sig || Date.now() > expiresAt) return false;
  return safeEqual(signToken(expiresAt), token);
}

function isAdminRequest(req) {
  const header = req.headers['authorization'] || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  return verifyToken(token);
}

function clientIp(req) {
  return req.socket.remoteAddress || 'unknown';
}

function isLockedOut(ip) {
  const entry = loginFailures.get(ip);
  if (!entry) return false;
  if (Date.now() - entry.firstAt > LOGIN_LOCKOUT_MS) {
    loginFailures.delete(ip);
    return false;
  }
  return entry.count >= LOGIN_MAX_FAILURES;
}

function recordLoginFailure(ip) {
  const entry = loginFailures.get(ip);
  if (!entry || Date.now() - entry.firstAt > LOGIN_LOCKOUT_MS) {
    loginFailures.set(ip, { count: 1, firstAt: Date.now() });
  } else {
    entry.count++;
  }
}

// Files and folders that must never be served as static files
function isBlockedStaticPath(relPath) {
  const parts = relPath.split(/[\\/]+/).filter(Boolean);
  if (parts.some(p => p.startsWith('.'))) return true;           // .env, .git, etc.
  const first = (parts[0] || '').toLowerCase();
  if (first === 'data' || first === 'node_modules') return true;  // bookings & flight data
  if (parts.length === 1 && /^(server\.js|package(-lock)?\.json)$/i.test(parts[0])) return true;
  return false;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

// --- Helper Utilities ---
function readJSON(filePath, fallback = []) {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2));
      return fallback;
    }
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data || '[]');
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
    return fallback;
  }
}

function writeJSON(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err);
    return false;
  }
}

function sendJSON(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(payload));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 2e6) { // 2MB limit
        req.connection.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        resolve({});
      }
    });
    req.on('error', reject);
  });
}

function extractCityAndCode(str) {
  if (!str) return { city: '', code: '' };
  const match = str.match(/\(([A-Z]{3})\)/i);
  const code = match ? match[1].toUpperCase() : '';
  const city = str.replace(/\([A-Z]{3}\)/i, '').trim();
  return { city: city || str.trim(), code: code || (city.slice(0, 3).toUpperCase()) };
}

// Generate realistic luxury consolidator flights dynamically for any route
function generateDynamicLuxuryFlights(fromInfo, toInfo, cabinClass, departDate, returnDate) {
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

// --- HTTP Request Handler ---
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Handle CORS preflight
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    res.end();
    return;
  }

  // ==========================================
  // REST API: POST /api/search
  // ==========================================
  if (method === 'POST' && pathname === '/api/search') {
    try {
      const body = await parseBody(req);
      const fromStr = body.from || 'Mumbai (BOM)';
      const toStr = body.to || 'London (LHR)';
      const cabinClass = body.cabinClass || 'Business';
      const departDate = body.departDate || '';
      const returnDate = body.returnDate || '';
      const travelers = parseInt(body.travelers, 10) || 1;

      const fromInfo = extractCityAndCode(fromStr);
      const toInfo = extractCityAndCode(toStr);

      const allFlights = readJSON(FLIGHTS_FILE, []);
      let matchedFlights = allFlights.filter(f => {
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
          cabinClass: cabinClass,
          travelers: travelers,
          pricePerPax: wholesale,
          retailPricePerPax: retail,
          totalWholesale: totalWholesale,
          totalRetail: totalRetail,
          totalSavings: totalSavings,
          savingsPercentage: savingsPercentage,
          amenities: f.amenities || [
            '180° Lie-Flat Bed with Mattress',
            'Complimentary Luxury Sedan Pickup',
            'Gourmet Multi-Course Dining',
            'Lounge Access & Fast Track Security'
          ]
        };
      });

      sendJSON(res, 200, {
        success: true,
        count: results.length,
        query: { from: fromInfo, to: toInfo, cabinClass, departDate, returnDate, travelers },
        flights: results
      });
      return;
    } catch (err) {
      console.error('Search error:', err);
      sendJSON(res, 500, { success: false, error: 'Internal search engine error' });
      return;
    }
  }

  // ==========================================
  // REST API: POST /api/bookings
  // ==========================================
  if (method === 'POST' && pathname === '/api/bookings') {
    try {
      const body = await parseBody(req);
      if (!body.flight || !body.passengers || !body.passengers.length) {
        sendJSON(res, 400, { success: false, error: 'Invalid booking data. Passenger details required.' });
        return;
      }

      const pnrNumber = 'SV-' + Math.floor(10000 + Math.random() * 90000);
      const bookings = readJSON(BOOKINGS_FILE, []);

      const newBooking = {
        id: pnrNumber,
        pnr: pnrNumber,
        createdAt: new Date().toISOString(),
        status: 'new', // new -> contacted -> quoted -> ticketed -> sedan_dispatched -> completed
        flight: body.flight,
        passengers: body.passengers,
        sedanTransfer: body.sedanTransfer || {
          required: false,
          vehicleClass: 'Mercedes-Benz E-Class',
          pickupDate: body.flight.departDate || '',
          pickupTime: '02:00',
          pickupAddress: '',
          luggageCount: 2,
          passengerCount: body.passengers.length
        },
        notes: body.notes || 'Inbound luxury flight booking request from website.',
        quoteSentAt: null,
        ticketedAt: null
      };

      bookings.unshift(newBooking);
      writeJSON(BOOKINGS_FILE, bookings);

      sendJSON(res, 201, {
        success: true,
        message: 'Booking created and fare held successfully',
        pnr: pnrNumber,
        booking: newBooking
      });
      return;
    } catch (err) {
      console.error('Booking creation error:', err);
      sendJSON(res, 500, { success: false, error: 'Failed to create booking' });
      return;
    }
  }

  // ==========================================
  // REST API: GET /api/bookings/:ref (Client PNR Lookup)
  // ==========================================
  if (method === 'GET' && pathname.startsWith('/api/bookings/')) {
    const ref = pathname.replace('/api/bookings/', '').trim().toUpperCase();
    const phoneQuery = (parsedUrl.query.phone || '').replace(/[^0-9]/g, '');
    const bookings = readJSON(BOOKINGS_FILE, []);

    const found = bookings.find(b => b.pnr.toUpperCase() === ref || b.id.toUpperCase() === ref);
    if (!found) {
      sendJSON(res, 404, { success: false, error: `Booking reference ${ref} not found.` });
      return;
    }

    // Optional phone validation check if provided
    if (phoneQuery) {
      const pnrPhones = found.passengers.map(p => (p.phone || '').replace(/[^0-9]/g, ''));
      const matchesPhone = pnrPhones.some(ph => ph.endsWith(phoneQuery) || phoneQuery.endsWith(ph));
      if (!matchesPhone) {
        sendJSON(res, 401, { success: false, error: 'Phone number does not match passenger record.' });
        return;
      }
    }

    sendJSON(res, 200, { success: true, booking: found });
    return;
  }

  // ==========================================
  // REST API: POST /api/admin/login
  // ==========================================
  if (method === 'POST' && pathname === '/api/admin/login') {
    const ip = clientIp(req);
    if (!ADMIN_PASSWORD) {
      sendJSON(res, 503, { success: false, error: 'Admin access is disabled. Set ADMIN_PASSWORD on the server.' });
      return;
    }
    if (isLockedOut(ip)) {
      sendJSON(res, 429, { success: false, error: 'Too many failed attempts. Try again in 15 minutes.' });
      return;
    }
    let body = {};
    try { body = await parseBody(req); } catch (e) { /* treated as empty */ }
    if (!body.password || !safeEqual(body.password, ADMIN_PASSWORD)) {
      recordLoginFailure(ip);
      sendJSON(res, 401, { success: false, error: 'Incorrect password.' });
      return;
    }
    loginFailures.delete(ip);
    const expiresAt = Date.now() + TOKEN_TTL_MS;
    sendJSON(res, 200, { success: true, token: signToken(expiresAt), expiresAt });
    return;
  }

  // Every other /api/admin/* route requires a valid token
  if (pathname.startsWith('/api/admin/')) {
    if (!ADMIN_PASSWORD) {
      sendJSON(res, 503, { success: false, error: 'Admin access is disabled. Set ADMIN_PASSWORD on the server.' });
      return;
    }
    if (!isAdminRequest(req)) {
      sendJSON(res, 401, { success: false, error: 'Unauthorized. Please log in.' });
      return;
    }
  }

  // ==========================================
  // REST API: GET /api/admin/leads
  // ==========================================
  if (method === 'GET' && pathname === '/api/admin/leads') {
    const bookings = readJSON(BOOKINGS_FILE, []);
    
    // Compute admin KPI statistics
    let totalRevenue = 0;
    let totalSavings = 0;
    let pendingCount = 0;
    let ticketedCount = 0;
    let sedanScheduledCount = 0;

    bookings.forEach(b => {
      const wholesale = b.flight?.totalWholesale || b.flight?.pricePerPax || 0;
      const savings = b.flight?.totalSavings || 0;
      totalRevenue += wholesale;
      totalSavings += savings;

      if (b.status === 'new' || b.status === 'quoted') pendingCount++;
      if (b.status === 'ticketed' || b.status === 'sedan_dispatched') ticketedCount++;
      if (b.sedanTransfer?.required) sedanScheduledCount++;
    });

    sendJSON(res, 200, {
      success: true,
      stats: {
        totalLeads: bookings.length,
        totalRevenue: totalRevenue,
        totalSavingsGiven: totalSavings,
        pendingQuotes: pendingCount,
        ticketedBookings: ticketedCount,
        sedanTransfers: sedanScheduledCount
      },
      leads: bookings
    });
    return;
  }

  // ==========================================
  // REST API: PATCH /api/admin/leads/:id
  // ==========================================
  if (method === 'PATCH' && pathname.startsWith('/api/admin/leads/')) {
    try {
      const leadId = pathname.replace('/api/admin/leads/', '').trim();
      const body = await parseBody(req);
      const bookings = readJSON(BOOKINGS_FILE, []);

      const index = bookings.findIndex(b => b.id.toUpperCase() === leadId.toUpperCase() || b.pnr.toUpperCase() === leadId.toUpperCase());
      if (index === -1) {
        sendJSON(res, 404, { success: false, error: `Lead with ID ${leadId} not found.` });
        return;
      }

      if (body.status !== undefined && !VALID_STATUSES.includes(body.status)) {
        sendJSON(res, 400, { success: false, error: `Invalid status. Allowed: ${VALID_STATUSES.join(', ')}` });
        return;
      }

      if (body.status) bookings[index].status = body.status;
      if (body.notes !== undefined) bookings[index].notes = String(body.notes).slice(0, 5000);
      if (body.tier && bookings[index].flight) bookings[index].flight.tier = String(body.tier).slice(0, 100);
      if (body.status === 'quoted' && !bookings[index].quoteSentAt) {
        bookings[index].quoteSentAt = new Date().toISOString();
      }
      if (body.status === 'ticketed' && !bookings[index].ticketedAt) {
        bookings[index].ticketedAt = new Date().toISOString();
      }

      writeJSON(BOOKINGS_FILE, bookings);

      sendJSON(res, 200, {
        success: true,
        message: 'Lead updated successfully',
        lead: bookings[index]
      });
      return;
    } catch (err) {
      console.error('Lead update error:', err);
      sendJSON(res, 500, { success: false, error: 'Failed to update lead' });
      return;
    }
  }

  // ==========================================
  // Static File Serving
  // ==========================================
  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain' });
    res.end('405 Method Not Allowed');
    return;
  }

  let reqUrl = pathname === '/' ? '/index.html' : pathname;
  try { reqUrl = decodeURIComponent(reqUrl); } catch (e) {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    res.end('400 Bad Request');
    return;
  }
  const filePath = path.resolve(ROOT, '.' + reqUrl);
  const relPath = path.relative(ROOT, filePath);
  // Block path traversal (../) and private files such as data/bookings.json and .env
  if (relPath.startsWith('..') || path.isAbsolute(relPath) || reqUrl.includes('\0') || isBlockedStaticPath(relPath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found: ' + reqUrl);
      return;
    }

    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Smart Voyage 2.0 Server running at http://localhost:${PORT}`);
});
