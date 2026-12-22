// @ts-check
/**
 * MJD-MD-000 // CORE ARCHIVAL LOGIC & INTERACTION ENGINE
 * Target: Vanilla ES6, zero external libraries.
 * UK English spelling, no em dashes, strict ISO/UK dates without commas.
 * Hardened for production resilience, security sanitisation, and zero-leak concurrency.
 */

'use strict';

// Web3Forms API Endpoint & Client Key
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = 'f186f71c-0c63-4ea6-b656-9c6cecf4888b';

// Inline Fallbacks for Local / Offline / file:// Environments
const FALLBACK_PROJECTS = [
  {
    "id": "MJD-EXP-01",
    "date": "October 2026",
    "title": "Live Sports Dashboards",
    "category": "Frontend & Live Data",
    "status": "Active",
    "summary": "Three static dashboards with no frameworks, hosted on GitHub Pages: NFL field positions, NBA shot charts and the Tour de France points race, all built to run in the browser.",
    "details": "Plain ES6 and CSS Grid throughout. NFL Live tracks drives with a tactical radar and win-probability view; NBA Live pairs a shot chart with a Scorigami tracker; the cycling dashboard follows the green-jersey race across every stage.",
    "tech": [
      "HTML5",
      "CSS Grid",
      "Vanilla JS",
      "GitHub Pages",
      "Live Telemetry"
    ],
    "links": {
      "nfl_live": "https://martindavies-code.github.io/nfl-live-dashboard/",
      "nba_live": "https://martindavies-code.github.io/nba-live-dashboard/",
      "tdf_live": "https://martindavies-code.github.io/tdf-dashboard/",
      "nfl": "https://github.com/martindavies-code/nfl-live-dashboard",
      "nba": "https://github.com/martindavies-code/nba-live-dashboard",
      "tdf": "https://github.com/martindavies-code/tdf-dashboard"
    },
    "images": [
      {
        "src": "assets/experiments/tdf.jpg",
        "alt": "The Tour de France points-classification dashboard in its green-jersey theme",
        "label": "Fig. 1 // Tour de France points",
        "href": "https://martindavies-code.github.io/tdf-dashboard/",
        "academicSrc": "assets/experiments-academic/tdf.jpg"
      },
      {
        "src": "assets/experiments/nfl.jpg",
        "alt": "NFL Live Command showing a final score between the Ravens and the Steelers",
        "label": "NFL Live",
        "href": "https://martindavies-code.github.io/nfl-live-dashboard/"
      },
      {
        "src": "assets/experiments/nba.jpg",
        "alt": "NBA Live Command demo-mode screenshot showing sample fixtures between the Celtics and the Pistons",
        "label": "NBA Live (demo data)",
        "href": "https://martindavies-code.github.io/nba-live-dashboard/"
      }
    ]
  },
  {
    "id": "MJD-EXP-02",
    "date": "November 2026",
    "title": "Sports Analysis",
    "category": "Empirical Data & Modelling",
    "status": "Active",
    "summary": "Three statistical studies that separate a good decision from a lucky outcome, across American football, mixed martial arts and all four tiers of English football.",
    "details": "Fourth Down Lab scores 3,177 decisions (as of 21 Dec 2026); the UFC study re-scores 32,876 rounds; Championship Formula covers 178 league tables (1981 to 2026, 90,430 matches, 236,562 goals) for Normal Person and Statistics Sicko.",
    "tech": [
      "Python",
      "XGBoost",
      "TypeScript",
      "React",
      "Statistical Modelling"
    ],
    "links": {
      "fourthdown_live": "https://martindavies-code.github.io/fourth-down-lab/",
      "fourthdown": "https://github.com/martindavies-code/fourth-down-lab",
      "ufc_live": "https://martindavies-code.github.io/ufc-judging-analysis/",
      "ufc": "https://github.com/martindavies-code/ufc-judging-analysis",
      "championship_live": "https://martindavies-code.github.io/championship-formula/",
      "championship": "https://github.com/martindavies-code/championship-formula"
    },
    "images": [
      {
        "src": "assets/experiments/fourthdown.jpg",
        "alt": "The Fourth Down Lab landing page, with manga-style artwork and a fourth-down decision grader",
        "label": "Fig. 2 // Fourth Down Lab",
        "href": "https://martindavies-code.github.io/fourth-down-lab/",
        "academicSrc": "assets/experiments-academic/fourthdown.jpg"
      },
      {
        "src": "assets/experiments/ufc.jpg",
        "alt": "The UFC judging audit, showing its Dissenter Index",
        "label": "UFC Audit",
        "href": "https://martindavies-code.github.io/ufc-judging-analysis/"
      },
      {
        "src": "assets/experiments/championship.jpg",
        "alt": "The Championship Formula landing page in blue and red retro styling",
        "label": "Championship Formula",
        "href": "https://martindavies-code.github.io/championship-formula/"
      }
    ]
  },
  {
    "id": "MJD-EXP-03",
    "date": "November 2026",
    "title": "RhythmQuest",
    "category": "Neurodiverse-Friendly Web App",
    "status": "Live",
    "summary": "A habit tracker built for neurodiverse minds, which asks for one task rather than forty, works offline and keeps its opinions about your streak to itself.",
    "details": "React 19 and TypeScript, with a Service Worker and no cloud tracking. A step helper breaks tasks down, a focus timer respects deadlines, streak shields forgive bad days and four companions grow through three stages. Nine languages, set in Lexend.",
    "tech": [
      "React 19",
      "TypeScript",
      "Local-First PWA",
      "Accessibility",
      "Vite"
    ],
    "links": {
      "live": "https://martindavies-code.github.io/neuro-action-tracker/",
      "github": "https://github.com/martindavies-code/neuro-action-tracker"
    },
    "images": [
      {
        "src": "assets/experiments/rhythmquest.jpg",
        "alt": "The RhythmQuest home screen asking what one thing the user wants to do",
        "label": "Fig. 3 // RhythmQuest home",
        "href": "https://martindavies-code.github.io/neuro-action-tracker/",
        "academicSrc": "assets/experiments-academic/rhythmquest.jpg"
      }
    ]
  },
  {
    "id": "MJD-EXP-04",
    "date": "November 2026",
    "title": "Perfect Day Pong",
    "category": "Browser Game",
    "status": "Live",
    "summary": "A 3D Pong roguelike in which you play John Birt, rebranding the BBC in 1997 by beating the cast of Perfect Day in matches scored like tennis, one singer at a time.",
    "details": "Opponents run up to Lou Reed. Instead of lives you lose licence fee, points follow tennis rules, and each victory moves the BBC logo from its 1988 look towards its 1997 one. Played in the browser, with no installation and no apology.",
    "tech": [
      "Vanilla JS",
      "Canvas",
      "Web Audio",
      "Roguelike",
      "GitHub Pages"
    ],
    "links": {
      "live": "https://martindavies-code.github.io/perfect-day-pong/",
      "github": "https://github.com/martindavies-code/perfect-day-pong"
    },
    "images": [
      {
        "src": "assets/experiments/pong.jpg",
        "alt": "A 3D Pong court mid-rally against Evan Dando in Perfect Day Pong",
        "label": "Fig. 4 // The court, mid-rally",
        "href": "https://martindavies-code.github.io/perfect-day-pong/",
        "academicSrc": "assets/experiments-academic/pong.jpg"
      }
    ]
  }
]

const FALLBACK_WRONG_MARTIN = [
  {
    "id": "IX8mW3_-ODQ",
    "date": "25 March 2026",
    "title": "Indoor Bowling Summer Season (Watch The Wood Hit The Jack)",
    "recipient": "Tony Tooley",
    "genre": "Green-Side Diss Track",
    "featured": true,
    "blurb": "Invited to sign up for friendly summer indoor-bowls matches. Replied with 'Watch the wood hit the jack': you're going down, Tooley.",
    "url": "https://youtube.com/shorts/IX8mW3_-ODQ"
  },
  {
    "id": "-o73jwe1zOU",
    "date": "6 November 2026",
    "title": "Fender Precision Bass Scratch Plate (Quotation q1110299)",
    "recipient": "Robin Whitnell, Absolute Music",
    "genre": "Slap-Bass Funk",
    "blurb": "Billed £32 to swap a white Fender Precision Bass scratch plate for a three-ply black one in Bournemouth. Though I was born in Poole Hospital, I denied all knowledge and sent a slap-bass funk track instead.",
    "url": "https://youtube.com/shorts/-o73jwe1zOU"
  },
  {
    "id": "OIk50i5G6s0",
    "date": "28 October 2026",
    "title": "98 Park Road Blackpool (Access Code)",
    "recipient": "Orbis Protect & RAM RE Property Advisors",
    "genre": "Blackpool Grime",
    "blurb": "Sent a daily security access code for a property in Blackpool. Replied with a grime track inspired by Blackpool's finest and mid-1990s rides on the Big One.",
    "url": "https://youtube.com/shorts/OIk50i5G6s0"
  },
  {
    "id": "Z-TMFaZ3zMA",
    "date": "3 July 2026",
    "title": "Corporate Debt Invoice #31053436",
    "recipient": "Blackpool Council Corporate Debt Team",
    "genre": "1990s Eurotechno",
    "blurb": "Chased for a housing services invoice at 89 Park Road, Blackpool. Sent a 1990s Eurotechno banger to cheer up the debt team after they apologised.",
    "url": "https://youtube.com/shorts/Z-TMFaZ3zMA"
  },
  {
    "id": "KuB0ttpxOGk",
    "date": "5 June 2026",
    "title": "44 White Street, East Gosford",
    "recipient": "Belle Property (NSW, Australia)",
    "genre": "Antipodean Pop",
    "blurb": "An Australian estate agent followed up after inspecting 'my' home for sale in East Gosford.",
    "url": "https://youtube.com/shorts/KuB0ttpxOGk"
  },
  {
    "id": "ghBa_4nWZXs",
    "date": "2 May 2026",
    "title": "Coed-Y-Mwstwr Golf Club Registration",
    "recipient": "Club Secretary, Bridgend",
    "genre": "Clubhouse Groove",
    "blurb": "Billed £145 for Welsh golf club membership. I live in London and don't play golf, though the secretary now owes me a pint in South Wales.",
    "url": "https://youtube.com/shorts/ghBa_4nWZXs"
  },
  {
    "id": "JJBr4ifUx0k",
    "date": "2 May 2026",
    "title": "Tree Surgery Quotation & T&Cs",
    "recipient": "DH Tree Services Ltd",
    "genre": "Arborist Anthem",
    "blurb": "Sent a quotation and terms for tree surgery. They loved the video, even if I turned down the T&Cs.",
    "url": "https://youtube.com/shorts/JJBr4ifUx0k"
  },
  {
    "id": "REU7E_LFO4g",
    "date": "28 April 2026",
    "title": "Phishing Alert Follow-Up",
    "recipient": "Rev'd Jen",
    "genre": "Parish Synth",
    "blurb": "A vicar wrote to warn that an earlier email from her account was a phishing scam.",
    "url": "https://youtube.com/shorts/REU7E_LFO4g"
  },
  {
    "id": "bloQ4W-Yii4",
    "date": "20 April 2026",
    "title": "Half-Term Swimming Time Change",
    "recipient": "Dunottar School Estates",
    "genre": "Poolside Electronic",
    "blurb": "Asked if Ruth and I could move our Wednesday 8pm swim session to 3pm during half-term.",
    "url": "https://youtube.com/shorts/bloQ4W-Yii4"
  },
  {
    "id": "BodhwN1eMNg",
    "date": "20 April 2026",
    "title": "TEACUPs Future Music Projects",
    "recipient": "John Stafford & The TEACUPs",
    "genre": "Ensemble Remix",
    "blurb": "Copied into a batch of sheet music for an amateur music group's upcoming repertoire.",
    "url": "https://youtube.com/shorts/BodhwN1eMNg"
  },
  {
    "id": "Gnq8ufUQGcg",
    "date": "17 April 2026",
    "title": "Jaguar Land Rover Air Vents Proof",
    "recipient": "Stratstone Milton Keynes JLR",
    "genre": "Showroom Dub",
    "blurb": "Sent photographic and video evidence that a vehicle's air vents were working as intended.",
    "url": "https://youtube.com/shorts/Gnq8ufUQGcg"
  },
  {
    "id": "CpVKoZjK6rA",
    "date": "2 April 2026",
    "title": "Devizes to Westminster Canoe Sponsorship",
    "recipient": "ThruDark Marketing & Finance",
    "genre": "Endurance Beats",
    "blurb": "Looped into a sponsorship thread meant for canoeist Martin Deaves. Put them in touch with the right Martin first, then sent the track.",
    "url": "https://youtube.com/shorts/CpVKoZjK6rA"
  }
];

const FALLBACK_PLAYLISTS = [
  {
    "id": "MJD-PL-01",
    "title": "I think I am better at music than Paul McCartney",
    "genre": "Beatles Competitor Complex",
    "summary": "Arrogant artists who thought they could top the actual Beatles and still did not disgrace themselves.",
    "url": "https://open.spotify.com/playlist/4hnCZBij1qGdPZRAiE71T0?si=bbcabaaf94d8430f",
    "cover": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84b2d6d1d19aaf56a5c22443c5"
  },
  {
    "id": "MJD-PL-02",
    "title": "Shh! Library music that goes off",
    "genre": "Vintage Production & Funk",
    "summary": "Obscure archive cues, driving library rhythms and heavy analogue breaks that have no business hitting this hard.",
    "url": "https://open.spotify.com/playlist/4csU0MIgjxpyqKM7Px644N?si=d5c9ff2ba955438e",
    "cover": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84c5a4f4f9a815020bc6bd10f5"
  },
  {
    "id": "MJD-PL-03",
    "title": "Thomas the Skank Engine",
    "genre": "2-Tone & Third Wave Ska",
    "summary": "Full-throttle skanking rhythms, brass stabs and uptempo offbeats built for maximum velocity.",
    "url": "https://open.spotify.com/playlist/6mC7gndFXdtk3LJLbUDVgj?si=a791a47a7f1a4987",
    "cover": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da8419cd7276e06ba1bc8c390162"
  },
  {
    "id": "MJD-PL-04",
    "title": "Motherflipping House",
    "genre": "Classic & Acid House",
    "summary": "A sprawling collection of raw Chicago 808s, soaring piano riffs and late-night warehouse euphoria.",
    "url": "https://open.spotify.com/playlist/2BwxWj5Fu2jEYrINWq5328?si=e49ef1dda702411e",
    "cover": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84bfeff31b761f35a007a19b9a"
  },
  {
    "id": "MJD-PL-05",
    "title": "One note bangers",
    "genre": "Monotone Minimalism",
    "summary": "Hypnosis by repetition: tracks that lock on to a single pitch and ride it into orbit.",
    "url": "https://open.spotify.com/playlist/7qL4TX5jWjdoATM7w0r09A?si=c8491926a3c84303",
    "cover": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da843dd31a8ee47e06721412d08b"
  },
  {
    "id": "MJD-PL-06",
    "title": "These songs have the same name! And! Crucially! They are great!",
    "genre": "Homonymic Pop & Rock",
    "summary": "Clusters of unrelated tracks that share a title, with no filler permitted.",
    "url": "https://open.spotify.com/playlist/3zmO1LfAtNKjO7XRbBPZjn?si=095998b5e9774b73",
    "cover": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84126fd21a35ada78fae9727df"
  },
  {
    "id": "MJD-PL-07",
    "title": "Beats to get shit done to",
    "genre": "High-Focus Propulsive Beats",
    "summary": "Driving electronic rhythms, sharp basslines and no distractions for long sessions at the terminal.",
    "url": "https://open.spotify.com/playlist/5BEXMpfmmhUrK6eDIAHkPl?si=f6ee7b698af14c72",
    "cover": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da8430794a4ef7fe5bf725ff2108"
  },
  {
    "id": "MJD-PL-08",
    "title": "The artist name is also in the song title!",
    "genre": "Self-Referential Anthems",
    "summary": "A recursive tracklist: Talk Talk by Talk Talk, Bad Company by Bad Company and others.",
    "url": "https://open.spotify.com/playlist/5iGsDPKitxHPFh56PZC1Sv?si=ca128496fe874803",
    "cover": "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84805d4d1a45912bcbb28ab80c"
  }
];

// App State
/** @type {any[]} */
let projectsData = [];
/** @type {any[]} */
let wrongMartinData = [];
/** @type {any[]} */
let playlistsData = [];

/* --- Custom Error Hierarchy --- */
class ValidationError extends Error {
  /**
   * @param {string} message
   */
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

class TransientNetworkError extends Error {
  /**
   * @param {string} message
   * @param {number} [status]
   */
  constructor(message, status = 500) {
    super(message);
    this.name = 'TransientNetworkError';
    this.status = status;
  }
}

/* --- Structured Diagnostic Logger --- */
/**
 * Log structured diagnostic events with sensitive credential redaction.
 * @param {'info' | 'warn' | 'error'} level
 * @param {string} code
 * @param {string} message
 * @param {Record<string, unknown>} [meta]
 * @returns {Record<string, unknown>}
 */
function logEvent(level, code, message, meta = {}) {
  const sanitizedMeta = { ...meta };
  if (sanitizedMeta.access_key) sanitizedMeta.access_key = '[REDACTED]';
  if (sanitizedMeta.email) sanitizedMeta.email = '[REDACTED]';

  const record = {
    timestamp: new Date().toISOString(),
    level,
    code,
    message,
    ...sanitizedMeta
  };

  if (level === 'error') {
    console.error(`[MJD-ARCHIVE][${code}]`, message, sanitizedMeta);
  } else if (level === 'warn') {
    console.warn(`[MJD-ARCHIVE][${code}]`, message, sanitizedMeta);
  } else {
    console.log(`[MJD-ARCHIVE][${code}]`, message, sanitizedMeta);
  }

  return record;
}

/* --- Pure Domain Utilities & Sanitisation --- */

/**
 * Escapes HTML entity characters in a string.
 * @param {unknown} str
 * @returns {string}
 */
function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Validates and sanitises a URL to prevent javascript: or data: XSS injection.
 * Whitelists https:, http:, or internal relative anchor paths.
 * @param {unknown} url
 * @param {boolean} [allowRelative=true]
 * @returns {string}
 */
function sanitizeUrl(url, allowRelative = true) {
  if (typeof url !== 'string') return '#';
  const trimmed = url.trim();
  if (!trimmed) return '#';

  if (allowRelative && (trimmed.startsWith('#') || trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('../'))) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
  } catch {
    // Malformed URL, fail safe
  }

  return '#';
}

/**
 * Strictly validates a YouTube video identifier string against allowed base64url characters.
 * @param {unknown} id
 * @returns {boolean}
 */
function isValidVideoId(id) {
  return typeof id === 'string' && /^[A-Za-z0-9_-]{6,15}$/.test(id);
}

/**
 * Safe local storage reader that catches SecurityError / DOMException.
 * @param {Storage | null | undefined} storage
 * @param {string} key
 * @param {string} defaultValue
 * @returns {string}
 */
function safeGetStorage(storage, key, defaultValue) {
  try {
    if (!storage) return defaultValue;
    const value = storage.getItem(key);
    return value !== null ? value : defaultValue;
  } catch (err) {
    logEvent('warn', 'STORAGE_READ_FAILED', 'Failed to read from storage', { key, error: String(err) });
    return defaultValue;
  }
}

/**
 * Safe local storage writer that catches SecurityError / DOMException.
 * @param {Storage | null | undefined} storage
 * @param {string} key
 * @param {string} value
 * @returns {boolean}
 */
function safeSetStorage(storage, key, value) {
  try {
    if (!storage) return false;
    storage.setItem(key, value);
    return true;
  } catch (err) {
    logEvent('warn', 'STORAGE_WRITE_FAILED', 'Failed to write to storage', { key, error: String(err) });
    return false;
  }
}

/**
 * Normalises theme values to strictly 'light' or 'dark'.
 * @param {unknown} value
 * @returns {'light' | 'dark'}
 */
function normalizeTheme(value) {
  return value === 'light' ? 'light' : 'dark';
}

/**
 * Resolves catalogue link labels for project cards.
 * @param {string} key
 * @returns {string}
 */
function resolveLinkLabel(key) {
  const k = key.toLowerCase();
  if (k === 'nfl') return 'NFL RADAR // GITHUB &nearr;';
  if (k === 'nfl_live') return 'NFL RADAR // LIVE &nearr;';
  if (k === 'nba') return 'NBA LIVE // GITHUB &nearr;';
  if (k === 'nba_live') return 'NBA LIVE // LIVE &nearr;';
  if (k === 'tdf') return 'TDF POINTS // GITHUB &nearr;';
  if (k === 'tdf_live') return 'TDF POINTS // LIVE &nearr;';
  if (k === 'ufc') return 'UFC AUDIT // GITHUB &nearr;';
  if (k === 'ufc_live') return 'UFC AUDIT // LIVE &nearr;';
  if (k === 'fourthdown') return '4TH DOWN LAB // GITHUB &nearr;';
  if (k === 'fourthdown_live') return '4TH DOWN LAB // LIVE &nearr;';
  if (k === 'championship') return 'CHAMPIONSHIP FORMULA // GITHUB &nearr;';
  if (k === 'championship_live') return 'CHAMPIONSHIP FORMULA // LIVE &nearr;';
  if (k === 'github') return 'GITHUB // REPO &nearr;';
  if (k === 'youtube') return 'YOUTUBE // SHORT &nearr;';
  if (k === 'live' || k === 'demo') return 'LAUNCH // LIVE &nearr;';
  return `${escapeHtml(key.toUpperCase())} // ACCESS &nearr;`;
}

/**
 * Validates and normalises contact form data fields.
 * @param {Record<string, unknown>} raw
 * @returns {{ name: string, email: string, subject: string, message: string }}
 */
function validateContactPayload(raw) {
  if (!raw || typeof raw !== 'object') {
    throw new ValidationError('Invalid transmission payload structure.');
  }

  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const subject = typeof raw.subject === 'string' ? raw.subject.trim() : '';
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';

  if (!name) throw new ValidationError('Name is required before transmitting.');
  if (name.length > 100) throw new ValidationError('Name exceeds maximum limit of 100 characters.');

  if (!email) throw new ValidationError('Email is required before transmitting.');
  if (email.length > 254) throw new ValidationError('Email exceeds maximum limit of 254 characters.');

  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  if (!emailRegex.test(email)) {
    throw new ValidationError('Please provide a valid return email address.');
  }

  if (subject.length > 200) throw new ValidationError('Subject exceeds maximum limit of 200 characters.');

  if (!message) throw new ValidationError('Message content is required before transmitting.');
  if (message.length > 5000) throw new ValidationError('Message exceeds maximum limit of 5000 characters.');

  return {
    name,
    email,
    subject: subject || 'General Transmission',
    message
  };
}

/* --- Resilient Network Fetch Layer --- */

/**
 * Executes a fetch request with an explicit AbortController timeout ceiling.
 * @param {string} url
 * @param {RequestInit} [options={}]
 * @param {number} [timeoutMs=5000]
 * @param {typeof fetch} [customFetch=fetch]
 * @returns {Promise<Response>}
 */
async function fetchWithTimeout(url, options = {}, timeoutMs = 5000, customFetch = fetch) {
  const controller = new AbortController();
  const signal = controller.signal;
  const timeoutId = setTimeout(() => {
    controller.abort(new TransientNetworkError(`Request timed out after ${timeoutMs}ms`, 408));
  }, timeoutMs);

  try {
    const mergedOptions = { ...options, signal };
    const response = await customFetch(url, mergedOptions);
    return response;
  } catch (err) {
    if (err && (/** @type {any} */ (err).name === 'AbortError' || err instanceof TransientNetworkError)) {
      throw new TransientNetworkError(`Request timed out after ${timeoutMs}ms`, 408);
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Fetches JSON with automatic retry on transient failures and exponential backoff.
 * @param {string} url
 * @param {RequestInit} [options={}]
 * @param {{ timeoutMs?: number, maxRetries?: number, baseDelayMs?: number }} [config={}]
 * @param {typeof fetch} [customFetch=fetch]
 * @returns {Promise<any>}
 */
async function fetchJsonWithRetry(url, options = {}, { timeoutMs = 5000, maxRetries = 2, baseDelayMs = 200 } = {}, customFetch = fetch) {
  let lastError = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetchWithTimeout(url, options, timeoutMs, customFetch);
      if (!res.ok) {
        if (res.status === 408 || res.status === 429 || res.status >= 500) {
          throw new TransientNetworkError(`Server returned transient status ${res.status}`, res.status);
        }
        throw new ValidationError(`HTTP error ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      lastError = err;
      if (err instanceof ValidationError || attempt === maxRetries) {
        throw err;
      }
      const delay = baseDelayMs * Math.pow(2, attempt) + Math.random() * 50;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}

/* --- Pure HTML Template Builders --- */

/**
 * Generates the screenshot block for a project card: the first image is the
 * hero, any further images form a strip of captioned tiles. Images with an
 * `href` link out to the live app; every image is lazy-loaded.
 * @param {any} item
 * @returns {string}
 */
function buildProjectShotsHtml(item, doc = (typeof document !== 'undefined' ? document : null), isFirstCard = false) {
  const images = Array.isArray(item.images)
    ? item.images.filter((/** @type {any} */ img) => img && typeof img.src === 'string' && img.src.trim())
    : [];
  if (images.length === 0) return '';

  const academic = isAcademicMode(doc);

  const shotHtml = (/** @type {any} */ img, /** @type {boolean} */ isHero) => {
    const normalSrc = img.src;
    const acadSrc = typeof img.academicSrc === 'string' && img.academicSrc.trim() ? img.academicSrc : normalSrc;
    const activeSrc = (isHero && academic) ? acadSrc : normalSrc;
    const dims = isHero
      ? (academic ? 'width="360" height="225"' : 'width="1000" height="625"')
      : 'width="640" height="400"';
    const dataAttrs = isHero && acadSrc !== normalSrc
      ? ` data-normal-src="${escapeHtml(normalSrc)}" data-academic-src="${escapeHtml(acadSrc)}"`
      : '';
    const loadingAttr = (isHero && isFirstCard) ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
    const picture = `<img src="${escapeHtml(activeSrc)}" alt="${escapeHtml(img.alt || item.title)}" ${dims}${dataAttrs} ${loadingAttr} decoding="async">`;
    const caption = img.label ? `<figcaption class="project-shot-label">${escapeHtml(img.label)}</figcaption>` : '';
    const href = typeof img.href === 'string' && img.href.trim() ? sanitizeUrl(img.href, false) : '';
    const inner = href
      ? `<a class="project-shot-link" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${picture}</a>`
      : picture;
    return `<figure class="project-shot${isHero ? ' project-shot-hero' : ''}">${inner}${caption}</figure>`;
  };

  const [hero, ...rest] = images;
  const strip = rest.length > 0
    ? `<div class="project-shot-strip project-shot-strip-${Math.min(rest.length, 3)}">${rest.map((/** @type {any} */ img) => shotHtml(img, false)).join('')}</div>`
    : '';
  return `<div class="project-shots">${shotHtml(hero, true)}${strip}</div>`;
}

/**
 * Generates markup for a project card.
 * @param {any} item
 * @param {number} [index=0]
 * @param {Document | null} [doc]
 * @returns {string}
 */
function buildProjectCardHtml(item, index = 0, doc = (typeof document !== 'undefined' ? document : null)) {
  const itemId = item.id || item.catalogue || 'MJD-EXP';
  const itemDate = item.date || '';
  const itemTech = Array.isArray(item.tech) ? item.tech : (Array.isArray(item.tags) ? item.tags : []);

  const linkKeys = item.links && typeof item.links === 'object' ? Object.keys(item.links) : [];
  let linksSectionHtml = '';

  if (linkKeys.length > 0) {
    const isSingleLink = linkKeys.length === 1;
    const isQuadLink = linkKeys.length === 4 || linkKeys.length === 6;
    const linksHtml = linkKeys.map(key => {
      const rawUrl = item.links[key];
      const safeUrl = sanitizeUrl(rawUrl, true);
      const label = resolveLinkLabel(key);
      return `<a href="${escapeHtml(safeUrl)}" class="card-link" target="_blank" rel="noopener noreferrer">${label}</a>`;
    }).join('');

    const layoutClass = isSingleLink ? 'single-link' : (isQuadLink ? 'quad-links' : '');
    linksSectionHtml = `
      <div class="card-links ${layoutClass}">
        ${linksHtml}
      </div>
    `;
  } else if (typeof item.footerNote === 'string' && item.footerNote.trim()) {
    linksSectionHtml = `
      <div class="card-links single-link">
        <span class="card-link card-link-static">${escapeHtml(item.footerNote.trim())}</span>
      </div>
    `;
  }

  const imageHtml = buildProjectShotsHtml(item, doc, index === 0);

  return `
    <article class="project-card" data-category="${escapeHtml(item.category)}">
      ${imageHtml}
      <div class="card-top-bar">
        <div class="card-cat-group">
          <span class="card-cat">${escapeHtml(itemId)}</span>
          ${itemDate ? `<span class="card-date">${escapeHtml(itemDate)}</span>` : ''}
        </div>
      </div>
      <div class="card-content">
        <div class="card-category-tag">${escapeHtml(item.category)}</div>
        <h3 class="card-title">${escapeHtml(item.title)}</h3>
        <p class="card-summary">${escapeHtml(item.summary)}</p>
        ${item.details ? `
          <div class="card-details">
            <p>${escapeHtml(item.details)}</p>
          </div>
        ` : ''}
        <div class="card-tags">
          ${itemTech.map((/** @type {string} */ t) => `<span class="tag-pill">${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>
      ${linksSectionHtml}
    </article>
  `;
}

/**
 * Generates markup for a Wrong Martin Short card.
 * @param {any} item
 * @param {number} index
 * @returns {string}
 */
function buildShortCardHtml(item, index, doc = (typeof document !== 'undefined' ? document : null)) {
  const paddedIndex = `WM-${String(index + 1).padStart(2, '0')}`;
  const escapedTitle = escapeHtml(item.title);
  const escapedRecipient = escapeHtml(item.recipient);
  const escapedGenre = escapeHtml(item.genre);
  const escapedBlurb = escapeHtml(item.blurb);
  const safeUrl = sanitizeUrl(item.url, true);
  const videoId = isValidVideoId(item.id) ? item.id : '';
  const dateStr = escapeHtml(item.date);
  const isFeatured = Boolean(item.featured);
  const academic = isAcademicMode(doc);

  const thumbSrc = videoId
    ? (academic ? `./assets/shorts-academic/${escapeHtml(videoId)}.jpg` : `https://i.ytimg.com/vi/${escapeHtml(videoId)}/hqdefault.jpg`)
    : '';

  return `
    <article class="short-card ${isFeatured ? 'featured' : ''}" id="card-${escapeHtml(videoId || paddedIndex)}">
      <div class="short-card-header ${isFeatured ? 'featured-header' : ''}">
        <span class="short-index">
          ${paddedIndex}
          ${isFeatured ? '<span class="featured-tag">&#9733; FAVOURITE</span>' : ''}
        </span>
        <span class="short-date">${dateStr}</span>
      </div>

      <div class="stage-wrapper">
        ${isFeatured ? `
          <div class="featured-stage-ribbon" aria-label="Creator's Pick: Favourite Song">
            <span>&#9733; CREATOR&apos;S PICK // FAVOURITE SONG</span>
          </div>
        ` : ''}
        <button
          class="yt-facade"
          type="button"
          data-video-id="${escapeHtml(videoId)}"
          data-title="${escapedTitle}"
          aria-label="Play Shorts: ${escapedTitle}">
          <img
            src="${thumbSrc}"
            alt="Thumbnail for ${escapedTitle}"
            loading="lazy"
            decoding="async"
            width="${academic ? 240 : 480}"
            height="${academic ? 426 : 854}">
          <div class="play-overlay">
            <span class="play-badge">
              <span class="play-icon">&#9654;</span> PLAY SHORTS
            </span>
          </div>
          <span class="genre-tag" aria-hidden="true">${escapedGenre}</span>
        </button>
      </div>

      <div class="short-card-body">
        <h3 class="short-title">${escapedTitle}</h3>
        <div class="short-recipient">TO: <strong>${escapedRecipient}</strong></div>
        <p class="short-blurb">${escapedBlurb}</p>
      </div>

      <div class="short-footer">
        <a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="yt-fallback-link">
          WATCH ON YOUTUBE &nearr;
        </a>
      </div>
    </article>
  `;
}

/**
 * Generates markup for the Wrong Martin 12th card (Submission Terminal).
 * @returns {string}
 */
function buildSubmissionCardHtml() {
  return `
    <article class="short-card submission-card" id="card-dispatch-submission">
      <div class="short-card-header">
        <span class="short-index">WM-12</span>
        <span class="short-date">INCOMING LOG</span>
      </div>

      <div class="stage-wrapper submission-stage">
        <div class="submission-terminal">
          <div class="terminal-signal-circle">
            <span class="radar-dot">&#9679;</span>
          </div>
          <div class="terminal-meta-tag">CLEARING HOUSE // AWAITING DISPATCH</div>
          <div class="terminal-callout">YOUR MISDIRECTED EMAIL COULD BE NEXT</div>
        </div>
        <span class="genre-tag">AWAITING AUDIO RESPONSE</span>
      </div>

      <div class="short-card-body">
        <h3 class="short-title">The Next Wrong Martin Davies</h3>
        <div class="short-recipient">TO: <strong>Accidental Senders Everywhere</strong></div>
        <p class="short-blurb">
          Did someone copy you in on Blackpool council tax, Welsh golf subscriptions, or tree felling? Send it through and it may become the next custom reply track.
        </p>
      </div>

      <div class="short-footer">
        <a href="./contact" class="yt-fallback-link dispatch-submit-link">
          REPORT MISDIRECTED EMAIL &darr;
        </a>
      </div>
    </article>
  `;
}

/**
 * Generates markup for a Spotify playlist card.
 * @param {any} item
 * @returns {string}
 */
function buildPlaylistCardHtml(item, doc = (typeof document !== 'undefined' ? document : null)) {
  const escapedId = escapeHtml(item.id);
  const escapedTitle = escapeHtml(item.title);
  const escapedGenre = escapeHtml(item.genre);
  const escapedSummary = escapeHtml(item.summary);
  const safeUrl = sanitizeUrl(item.url, true);
  const academic = isAcademicMode(doc);

  const safeCover = academic
    ? `./assets/playlists-academic/${escapedId}.jpg`
    : sanitizeUrl(item.cover, true);

  const playlistMatch = (item.url || '').match(/playlist\/([a-zA-Z0-9]+)/);
  const playlistId = playlistMatch ? playlistMatch[1] : '';
  const embedUrl = playlistId ? `https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator&theme=0` : '';

  return `
    <article class="playlist-card" id="card-${escapedId}">
      <div class="playlist-top-bar">
        <span class="playlist-cat">${escapedId}</span>
      </div>

      <div class="playlist-cover-wrapper">
        <a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="playlist-cover-link" tabindex="-1"><img
          src="${escapeHtml(safeCover)}"
          alt="Cover artwork for ${escapedTitle}"
          class="playlist-cover-img"
          loading="lazy"
          decoding="async"
          width="${academic ? 260 : 640}"
          height="${academic ? 260 : 640}"></a>
      </div>

      <div class="playlist-body">
        <div class="playlist-genre">${escapedGenre}</div>
        <h3 class="playlist-title">${escapedTitle}</h3>
        <p class="playlist-desc">${escapedSummary}</p>
      </div>

      <div class="playlist-footer">
        <a
          href="${escapeHtml(safeUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="spotify-btn"
          aria-label="Open in Spotify: ${escapedTitle}">
          OPEN IN SPOTIFY &nearr;
        </a>
        ${embedUrl ? `
          <button
            type="button"
            class="spotify-preview-btn"
            data-embed-url="${escapeHtml(embedUrl)}"
            aria-label="Instant preview: ${escapedTitle}">
            <span class="preview-btn-icon">&#9654;</span> INSTANT PREVIEW
          </button>
        ` : ''}
      </div>
    </article>
  `;
}

/**
 * Replaces a YouTube facade with an accessible, auto-playing iframe using DOM API elements.
 * @param {HTMLElement | null} stageWrapper
 * @param {string} videoId
 * @param {string} title
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 * @returns {boolean}
 */
function swapYoutubeFacade(stageWrapper, videoId, title, doc = (typeof document !== 'undefined' ? document : null)) {
  if (!stageWrapper || !isValidVideoId(videoId) || !doc) return false;

  const safeTitle = typeof title === 'string' && title.trim() ? title.trim() : 'YouTube Short';

  const iframe = doc.createElement('iframe');
  iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
  iframe.title = safeTitle;
  iframe.setAttribute('frameborder', '0');
  iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
  iframe.setAttribute('allowfullscreen', 'true');
  iframe.style.width = '100%';
  iframe.style.height = '100%';
  iframe.style.border = '0';
  iframe.style.display = 'block';

  stageWrapper.replaceChildren(iframe);
  return true;
}

/**
 * Swaps playlist artwork with a live Spotify embed player.
 * @param {HTMLElement | null} coverWrapper
 * @param {string} embedUrl
 * @param {HTMLElement | null} [previewBtn=null]
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 * @returns {boolean}
 */
function swapSpotifyFacade(coverWrapper, embedUrl, previewBtn = null, doc = (typeof document !== 'undefined' ? document : null)) {
  if (!coverWrapper || !embedUrl || !doc) return false;
  const safeEmbedUrl = sanitizeUrl(embedUrl, false);
  if (!safeEmbedUrl || !safeEmbedUrl.startsWith('https://open.spotify.com/embed/')) return false;

  const iframe = doc.createElement('iframe');
  iframe.src = safeEmbedUrl;
  iframe.width = '100%';
  iframe.height = '100%';
  iframe.frameBorder = '0';
  iframe.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
  iframe.loading = 'lazy';
  iframe.className = 'spotify-embed-iframe';
  iframe.title = 'Spotify Playlist Preview Player';

  coverWrapper.replaceChildren(iframe);

  if (previewBtn) {
    previewBtn.classList.add('preview-active');
    previewBtn.innerHTML = 'STREAMING ACTIVE &bull;';
    previewBtn.setAttribute('aria-pressed', 'true');
  }
  return true;
}

/* --- Section Controller Initialisers --- */

function isAcademicMode(doc = (typeof document !== 'undefined' ? document : null)) {
  if (!doc) return false;
  return doc.documentElement.classList.contains('academic-mode');
}

/**
 * Initialises Distinguished Academic Mode toggle with persistent preference and truthful accessibility state.
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 * @param {Storage | null} [storage=(typeof localStorage !== 'undefined' ? localStorage : null)]
 */
function initAcademicMode(doc = (typeof document !== 'undefined' ? document : null), storage = (typeof localStorage !== 'undefined' ? localStorage : null)) {
  if (!doc) return;
  const root = doc.documentElement;
  const toggleBtn = doc.getElementById('academic-toggle');

  const rawPref = safeGetStorage(storage, 'mjd_academic_mode', 'false');
  const isAcademic = rawPref === 'true';
  applyAcademicMode(isAcademic);

  if (toggleBtn && !toggleBtn.dataset.listenerBound) {
    toggleBtn.dataset.listenerBound = 'true';
    toggleBtn.addEventListener('click', () => {
      const currentlyOn = root.classList.contains('academic-mode');
      const newMode = !currentlyOn;
      applyAcademicMode(newMode);
      safeSetStorage(storage, 'mjd_academic_mode', String(newMode));
    });
  }

  /**
   * @param {boolean} enabled
   */
  function applyAcademicMode(enabled) {
    if (root && root.classList) {
      if (enabled) {
        root.classList.add('academic-mode');
      } else {
        root.classList.remove('academic-mode');
      }
    }

    if (toggleBtn) {
      toggleBtn.removeAttribute('aria-pressed');
      toggleBtn.setAttribute('aria-checked', enabled ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', enabled
        ? 'Distinguished Academic Mode is active. Click to switch to normal styled mode.'
        : 'Distinguished Academic Mode is inactive. Click to switch to plain academic mode.');
      toggleBtn.title = enabled
        ? 'Distinguished Academic Mode is active. Click to switch to normal styled mode.'
        : 'Distinguished Academic Mode is inactive. Click to switch to plain academic mode.';
    }

    // The initial HTML only loads the chosen portrait. Supply missing variants
    // on a live switch without eagerly downloading full-size normal images.
    const portrait = typeof doc.querySelector === 'function' ? doc.querySelector('.about-portrait') : null;
    if (portrait) {
      const variants = enabled
        ? [['portrait-academic', './assets/martin-academic.jpg', 360]]
        : [['portrait-dark', './assets/martin.jpg', 800], ['portrait-light', './assets/martin-light.jpg', 800]];
      variants.forEach(([className, src, size]) => {
        if (portrait.querySelector('.' + className)) return;
        const image = doc.createElement('img');
        image.className = className;
        image.src = src;
        image.alt = 'Stylised glitch-art portrait of Martin Davies, bald with a stubbled beard, wearing a knitted hoodie';
        image.width = size;
        image.height = size;
        image.decoding = 'async';
        portrait.appendChild(image);
      });
    }

    // In-place thumbnail swaps so active iframes are never torn down
    if (typeof doc.querySelectorAll === 'function') {
      doc.querySelectorAll('.short-card .yt-facade img').forEach((img) => {
        const facade = typeof img.closest === 'function' ? img.closest('.yt-facade') : null;
        const vid = facade && typeof facade.getAttribute === 'function' ? facade.getAttribute('data-video-id') : '';
        if (!vid || !isValidVideoId(vid)) return;
        img.src = enabled ? `./assets/shorts-academic/${vid}.jpg` : `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`;
        img.width = enabled ? 240 : 480;
        img.height = enabled ? 426 : 854;
      });
      doc.querySelectorAll('.playlist-card .playlist-cover-img').forEach((img) => {
        const card = typeof img.closest === 'function' ? img.closest('.playlist-card') : null;
        const cat = card && typeof card.querySelector === 'function' ? card.querySelector('.playlist-cat') : null;
        const plId = cat && cat.textContent ? cat.textContent.trim() : '';
        const match = playlistsData.find((p) => p.id === plId);
        if (!match) return;
        img.src = enabled ? `./assets/playlists-academic/${plId}.jpg` : sanitizeUrl(match.cover, true);
        img.width = enabled ? 260 : 640;
        img.height = enabled ? 260 : 640;
      });
      doc.querySelectorAll('.project-shot-hero img[data-academic-src]').forEach((img) => {
        const targetSrc = enabled ? img.getAttribute('data-academic-src') : img.getAttribute('data-normal-src');
        if (targetSrc) {
          img.src = targetSrc;
          img.width = enabled ? 360 : 1000;
          img.height = enabled ? 225 : 625;
        }
      });
    }
    const consultancyThumb = typeof doc.getElementById === 'function' ? doc.getElementById('consultancy-video-thumb') : null;
    if (consultancyThumb) {
      consultancyThumb.src = enabled
        ? './assets/consultancy-academic/Nizwz-Uv8tI.jpg'
        : 'https://i.ytimg.com/vi/Nizwz-Uv8tI/maxresdefault.jpg';
      consultancyThumb.width = enabled ? 480 : 1280;
      consultancyThumb.height = enabled ? 270 : 720;
    }
  }
}

/**
 * Initialises theme management with safe storage handling and accessibility labels.
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 * @param {Storage | null} [storage=(typeof localStorage !== 'undefined' ? localStorage : null)]
 */
function initTheme(doc = (typeof document !== 'undefined' ? document : null), storage = (typeof localStorage !== 'undefined' ? localStorage : null)) {
  if (!doc) return;
  const root = doc.documentElement;
  const toggleBtn = doc.getElementById('theme-toggle');
  const optLight = doc.getElementById('theme-opt-light');
  const optDark = doc.getElementById('theme-opt-dark');

  const rawTheme = safeGetStorage(storage, 'fac_md_theme', 'dark');
  const initialTheme = normalizeTheme(rawTheme);
  applyTheme(initialTheme);

  if (toggleBtn && !toggleBtn.dataset.listenerBound) {
    toggleBtn.dataset.listenerBound = 'true';
    toggleBtn.addEventListener('click', () => {
      const currentTheme = normalizeTheme(root.getAttribute('data-theme') || 'dark');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      applyTheme(newTheme);
      safeSetStorage(storage, 'fac_md_theme', newTheme);
    });
  }

  /**
   * @param {'light' | 'dark'} theme
   */
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    root.setAttribute('data-theme', theme);

    if (doc && typeof doc.querySelector === 'function') {
      const metaThemeColor = doc.querySelector('meta[name="theme-color"]');
      if (metaThemeColor && typeof metaThemeColor.setAttribute === 'function') {
        metaThemeColor.setAttribute('content', isDark ? '#121212' : '#F4F1EA');
      }
    }

    if (toggleBtn) {
      toggleBtn.setAttribute('aria-checked', isDark ? 'true' : 'false');
      toggleBtn.setAttribute(
        'aria-label',
        isDark
          ? 'Dark mode active. Click to switch to light mode.'
          : 'Light mode active. Click to switch to dark mode.'
      );
      toggleBtn.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    }

    if (optLight && optDark) {
      if (isDark) {
        optDark.classList.add('active');
        optDark.classList.remove('inactive');
        optLight.classList.remove('active');
        optLight.classList.add('inactive');
      } else {
        optLight.classList.add('active');
        optLight.classList.remove('inactive');
        optDark.classList.remove('active');
        optDark.classList.add('inactive');
      }
    }
  }
}

/**
 * Loads projects archive with resilient fallback.
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 * @param {typeof fetch | null} [customFetch=(typeof fetch !== 'undefined' ? fetch : null)]
 */
async function loadProjects(doc = (typeof document !== 'undefined' ? document : null), customFetch = (typeof fetch !== 'undefined' ? fetch : null)) {
  if (!customFetch) return;
  try {
    projectsData = await fetchJsonWithRetry('./data/projects.json', {}, { timeoutMs: 4000, maxRetries: 2 }, customFetch);
  } catch (err) {
    logEvent('warn', 'PROJECTS_FETCH_FALLBACK', 'Projects fetch failed; deploying fallback archive', { error: String(err) });
    projectsData = FALLBACK_PROJECTS;
  }
  renderProjects(doc);
}

/**
 * Renders projects grid.
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 */
function renderProjects(doc = (typeof document !== 'undefined' ? document : null)) {
  if (!doc) return;
  const container = doc.getElementById('projects-grid');
  const counterEl = doc.getElementById('project-counter');
  if (!container) return;

  if (counterEl) {
    counterEl.textContent = `${projectsData.length} R&D UNITS`;
  }

  if (projectsData.length === 0) {
    container.innerHTML = `<div class="loading-state">NO EXPERIMENTS FOUND</div>`;
    return;
  }

  container.innerHTML = projectsData.map((item, idx) => buildProjectCardHtml(item, idx, doc)).join('');
}

/**
 * Loads Wrong Martin transmissions with resilient fallback.
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 * @param {typeof fetch | null} [customFetch=(typeof fetch !== 'undefined' ? fetch : null)]
 */
async function loadWrongMartin(doc = (typeof document !== 'undefined' ? document : null), customFetch = (typeof fetch !== 'undefined' ? fetch : null)) {
  if (!customFetch) return;
  try {
    wrongMartinData = await fetchJsonWithRetry('./data/wrong-martin.json', {}, { timeoutMs: 4000, maxRetries: 2 }, customFetch);
  } catch (err) {
    logEvent('warn', 'WRONG_MARTIN_FETCH_FALLBACK', 'Wrong Martin fetch failed; deploying fallback archive', { error: String(err) });
    wrongMartinData = FALLBACK_WRONG_MARTIN;
  }
  renderWrongMartin(doc);
}

/**
 * Renders Wrong Martin grid and binds click delegation idempotently.
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 */
function renderWrongMartin(doc = (typeof document !== 'undefined' ? document : null)) {
  if (!doc) return;
  const container = doc.getElementById('wrong-martin-grid');
  if (!container) return;

  const cardsHtml = wrongMartinData.map((item, index) => buildShortCardHtml(item, index, doc)).join('');

  container.innerHTML = cardsHtml;

  // Idempotent Event Delegation for YouTube Facades
  if (!container.dataset.listenerBound) {
    container.dataset.listenerBound = 'true';
    container.addEventListener('click', (e) => {
      const target = /** @type {HTMLElement} */ (e.target);
      const facadeBtn = target.closest('.yt-facade');
      if (!facadeBtn) return;

      const videoId = facadeBtn.getAttribute('data-video-id') || '';
      const title = facadeBtn.getAttribute('data-title') || 'YouTube Short';
      const stageWrapper = /** @type {HTMLElement | null} */ (facadeBtn.closest('.stage-wrapper'));

      swapYoutubeFacade(stageWrapper, videoId, title, doc);
    });
  }
}

/**
 * Loads playlists archive with resilient fallback.
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 * @param {typeof fetch | null} [customFetch=(typeof fetch !== 'undefined' ? fetch : null)]
 */
async function loadPlaylists(doc = (typeof document !== 'undefined' ? document : null), customFetch = (typeof fetch !== 'undefined' ? fetch : null)) {
  if (!customFetch) return;
  try {
    playlistsData = await fetchJsonWithRetry('./data/playlists.json', {}, { timeoutMs: 4000, maxRetries: 2 }, customFetch);
  } catch (err) {
    logEvent('warn', 'PLAYLISTS_FETCH_FALLBACK', 'Playlists fetch failed; deploying fallback archive', { error: String(err) });
    playlistsData = FALLBACK_PLAYLISTS;
  }
  renderPlaylists(doc);
}

/**
 * Renders playlists grid.
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 */
function renderPlaylists(doc = (typeof document !== 'undefined' ? document : null)) {
  if (!doc) return;
  const container = doc.getElementById('playlists-grid');
  const counterEl = doc.getElementById('playlist-counter');
  if (!container) return;

  if (counterEl) {
    counterEl.textContent = `${playlistsData.length} SOUND ARCHIVES`;
  }

  container.innerHTML = playlistsData.map(item => buildPlaylistCardHtml(item, doc)).join('');

  if (container.dataset && !container.dataset.listenerBound && typeof container.addEventListener === 'function') {
    container.dataset.listenerBound = 'true';
    container.addEventListener('click', (e) => {
      const target = /** @type {HTMLElement | null} */ (e.target);
      const previewBtn = target && typeof target.closest === 'function' ? /** @type {HTMLElement | null} */ (target.closest('.spotify-preview-btn')) : null;
      if (!previewBtn) return;

      const embedUrl = previewBtn.getAttribute('data-embed-url') || '';
      if (!embedUrl) return;

      const card = previewBtn.closest('.playlist-card');
      const coverWrapper = card && typeof card.querySelector === 'function' ? /** @type {HTMLElement | null} */ (card.querySelector('.playlist-cover-wrapper')) : null;
      if (!coverWrapper) return;

      swapSpotifyFacade(coverWrapper, embedUrl, previewBtn, doc);
    });
  }
}

/**
 * Initialises the click-to-play YouTube facade on the Consultancy page idempotently.
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 */
function initConsultancyVideo(doc = (typeof document !== 'undefined' ? document : null)) {
  if (!doc || typeof doc.getElementById !== 'function') return;
  const facadeBtn = doc.getElementById('consultancy-video-facade');
  if (!facadeBtn || !facadeBtn.dataset || facadeBtn.dataset.listenerBound) return;
  if (typeof facadeBtn.addEventListener !== 'function') return;

  facadeBtn.dataset.listenerBound = 'true';
  facadeBtn.addEventListener('click', () => {
    const videoId = facadeBtn.getAttribute('data-video-id') || '';
    const title = facadeBtn.getAttribute('data-title') || 'Token Effort Enterprise Pitch Deck';
    const stageWrapper = typeof facadeBtn.closest === 'function'
      ? /** @type {HTMLElement | null} */ (facadeBtn.closest('.stage-wrapper'))
      : doc.getElementById('consultancy-video-stage');

    swapYoutubeFacade(stageWrapper, videoId, title, doc);
  });
}

/**
 * Initialises contact form submission handler with concurrency lock and input validation.
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 * @param {typeof fetch | null} [customFetch=(typeof fetch !== 'undefined' ? fetch : null)]
 * @param {Window | null} [win=(typeof window !== 'undefined' ? window : null)]
 */
function initContactForm(doc = (typeof document !== 'undefined' ? document : null), customFetch = (typeof fetch !== 'undefined' ? fetch : null), win = (typeof window !== 'undefined' ? window : null)) {
  if (!doc || !customFetch) return;
  const form = /** @type {HTMLFormElement | null} */ (doc.getElementById('contact-form'));
  const statusEl = doc.getElementById('form-status');
  const submitBtn = /** @type {HTMLButtonElement | null} */ (doc.getElementById('submit-btn'));

  if (!form || !statusEl || !submitBtn) return;
  if (form.dataset.listenerBound) return;
  form.dataset.listenerBound = 'true';
  if (typeof form.removeAttribute === 'function') {
    form.removeAttribute('hidden');
  }

  if (win && win.location && typeof win.location.search === 'string' && win.location.search) {
    try {
      const prefilledSubject = new URLSearchParams(win.location.search).get('subject');
      const subjectField = /** @type {HTMLInputElement | null} */ (
        form.querySelector('input[name="subject"]') ||
        (typeof doc.getElementById === 'function' ? doc.getElementById('form-subject') : null)
      );
      if (prefilledSubject && subjectField && !subjectField.value) {
        subjectField.value = prefilledSubject.trim().slice(0, 200);
      }
    } catch {
      // Ignore malformed query strings
    }
  }

  let isSubmitting = false;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (isSubmitting) {
      logEvent('warn', 'FORM_CONCURRENT_SUBMIT_BLOCKED', 'Blocked concurrent form submission attempt');
      return;
    }

    // Check honeypot
    const botcheck = /** @type {HTMLInputElement | null} */ (form.querySelector('input[name="botcheck"]'));
    if (botcheck && botcheck.checked) {
      logEvent('warn', 'FORM_BOT_DETECTED', 'Submission aborted via honeypot trigger');
      return;
    }

    const nameInput = /** @type {HTMLInputElement | null} */ (form.querySelector('input[name="name"]') || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('form-name') : null));
    const emailInput = /** @type {HTMLInputElement | null} */ (form.querySelector('input[name="email"]') || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('form-email') : null));
    const subjectInput = /** @type {HTMLInputElement | null} */ (form.querySelector('input[name="subject"]') || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('form-subject') : null));
    const messageInput = /** @type {HTMLTextAreaElement | null} */ (form.querySelector('textarea[name="message"]') || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('form-message') : null));

    const clearValidationErrors = () => {
      [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        if (input && typeof input.removeAttribute === 'function') {
          input.removeAttribute('aria-invalid');
        }
      });
    };

    const formData = new FormData(form);
    const rawObject = Object.fromEntries(formData.entries());

    let payload;
    try {
      payload = validateContactPayload(rawObject);
      clearValidationErrors();
    } catch (err) {
      clearValidationErrors();
      const msg = err instanceof ValidationError ? err.message : 'Please complete all required fields.';

      // Link field errors to the relevant controls and focus the first invalid field
      let targetInput = null;
      if (/name/i.test(msg)) {
        targetInput = nameInput;
      } else if (/email/i.test(msg)) {
        targetInput = emailInput;
      } else if (/subject/i.test(msg)) {
        targetInput = subjectInput;
      } else if (/message/i.test(msg)) {
        targetInput = messageInput;
      }

      if (targetInput) {
        if (typeof targetInput.setAttribute === 'function') {
          targetInput.setAttribute('aria-invalid', 'true');
        }
        if (typeof targetInput.focus === 'function') {
          targetInput.focus();
        }
      }

      showStatus(`Please check your details: ${msg}`, 'error');
      return;
    }

    // Attach verified access key
    const submissionBody = {
      ...payload,
      access_key: WEB3FORMS_ACCESS_KEY
    };

    isSubmitting = true;
    submitBtn.disabled = true;
    form.setAttribute('aria-busy', 'true');
    showStatus('Sending...', 'sending');

    try {
      const response = await fetchWithTimeout(
        WEB3FORMS_ENDPOINT,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(submissionBody)
        },
        10000,
        customFetch
      );

      const result = await response.json();

      if (response.status === 200 && result.success) {
        showStatus('Message sent. Thank you.', 'success');
        clearValidationErrors();
        form.reset();
      } else {
        const errorMsg = result && result.message
          ? result.message
          : 'Could not send your message. Please try again or message me on Bluesky.';
        showStatus(errorMsg, 'error');
      }
    } catch (err) {
      logEvent('error', 'CONTACT_TRANSMISSION_FAILED', 'Transmission packet failed', { error: String(err) });
      const errorMsg = err instanceof TransientNetworkError
        ? 'Sending timed out. Please try again or message me on Bluesky.'
        : 'Network error. Please try again or message me on Bluesky.';
      showStatus(errorMsg, 'error');
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });

  /**
   * @param {string} text
   * @param {'sending' | 'success' | 'error'} type
   */
  function showStatus(text, type) {
    if (statusEl) {
      statusEl.className = 'form-status active';
      statusEl.classList.add(`status-${type}`);
      statusEl.textContent = text;
    }
  }
}

/**
 * Initialises copy-to-clipboard functionality for contact handles with truthful feedback and failure recovery.
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 * @param {Navigator | null} [nav=(typeof navigator !== 'undefined' ? navigator : null)]
 */
function initCopyHandle(doc = (typeof document !== 'undefined' ? document : null), nav = (typeof navigator !== 'undefined' ? navigator : null)) {
  if (!doc || typeof doc.getElementById !== 'function') return;
  const copyBtn = doc.getElementById('copy-handle-btn');
  if (!copyBtn || !copyBtn.dataset || copyBtn.dataset.listenerBound) return;

  copyBtn.dataset.listenerBound = 'true';
  const labelSpan = copyBtn.querySelector('.copy-btn-text');
  const defaultText = labelSpan ? labelSpan.textContent : copyBtn.textContent;
  const copyStatus = doc.getElementById('copy-status');

  /** @type {ReturnType<typeof setTimeout> | null} */
  let resetTimer = null;

  copyBtn.addEventListener('click', async () => {
    const textToCopy = copyBtn.getAttribute('data-copy') || '@martindavi.es';
    if (resetTimer) {
      clearTimeout(resetTimer);
      resetTimer = null;
    }

    const hasClipboardApi = !!(nav && nav.clipboard && typeof nav.clipboard.writeText === 'function');

    if (!hasClipboardApi) {
      logEvent('warn', 'CLIPBOARD_UNSUPPORTED', 'Clipboard API unavailable; prompting manual selection');
      copyBtn.classList.remove('copied');
      copyBtn.classList.add('copy-failed');
      const failText = '[COPY FAILED // SELECT TEXT]';
      if (labelSpan) labelSpan.textContent = failText;
      else copyBtn.textContent = failText;

      if (copyStatus) {
        copyStatus.textContent = 'Automatic copy unavailable. Please select and copy @martindavi.es manually.';
      }

      resetTimer = setTimeout(() => {
        copyBtn.classList.remove('copy-failed');
        if (labelSpan) labelSpan.textContent = defaultText;
        else copyBtn.textContent = defaultText;
      }, 3000);
      return;
    }

    try {
      await nav.clipboard.writeText(textToCopy);
      copyBtn.classList.remove('copy-failed');
      copyBtn.classList.add('copied');
      const successText = '[COPIED // BUFFER READY]';
      if (labelSpan) labelSpan.textContent = successText;
      else copyBtn.textContent = successText;

      if (copyStatus) {
        copyStatus.textContent = 'Bluesky handle @martindavi.es copied to clipboard.';
      }

      resetTimer = setTimeout(() => {
        copyBtn.classList.remove('copied');
        if (labelSpan) labelSpan.textContent = defaultText;
        else copyBtn.textContent = defaultText;
      }, 2000);
    } catch (err) {
      logEvent('warn', 'CLIPBOARD_COPY_FAILED', 'Failed to copy handle to clipboard', { error: String(err) });
      copyBtn.classList.remove('copied');
      copyBtn.classList.add('copy-failed');
      const failText = '[COPY FAILED // SELECT TEXT]';
      if (labelSpan) labelSpan.textContent = failText;
      else copyBtn.textContent = failText;

      if (copyStatus) {
        copyStatus.textContent = 'Copy permission rejected. Please select and copy @martindavi.es manually.';
      }

      resetTimer = setTimeout(() => {
        copyBtn.classList.remove('copy-failed');
        if (labelSpan) labelSpan.textContent = defaultText;
        else copyBtn.textContent = defaultText;
      }, 3000);
    }
  });
}

/**
 * Initialises tactile keyboard shortcuts (1-6 for navigation, T for theme toggle) with persisted preference.
 * @param {Window | null} [win=(typeof window !== 'undefined' ? window : null)]
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 * @param {Storage | null} [storage=(typeof localStorage !== 'undefined' ? localStorage : null)]
 */
function initKeyboardNavigation(win = (typeof window !== 'undefined' ? window : null), doc = (typeof document !== 'undefined' ? document : null), storage = (typeof localStorage !== 'undefined' ? localStorage : null)) {
  if (!win || !doc || typeof win.addEventListener !== 'function') return;
  const root = doc.documentElement;
  if (!root || !root.dataset || root.dataset.hotkeysBound) return;
  root.dataset.hotkeysBound = 'true';

  let hotkeysEnabled = safeGetStorage(storage, 'mjd_hotkeys_enabled', 'true') === 'true';
  const toggleBtn = doc.getElementById('hotkeys-toggle-btn');

  function updateToggleUI() {
    if (!toggleBtn) return;
    if (hotkeysEnabled) {
      toggleBtn.textContent = '[HOTKEYS: 1-6 NAV // T THEME (ON)]';
      if (typeof toggleBtn.setAttribute === 'function') {
        toggleBtn.setAttribute('aria-checked', 'true');
        toggleBtn.setAttribute('aria-label', 'Keyboard shortcuts: Press 1-6 for navigation, T for theme toggle. Currently active. Click to disable.');
      }
    } else {
      toggleBtn.textContent = '[HOTKEYS: 1-6 NAV // T THEME (OFF)]';
      if (typeof toggleBtn.setAttribute === 'function') {
        toggleBtn.setAttribute('aria-checked', 'false');
        toggleBtn.setAttribute('aria-label', 'Keyboard shortcuts disabled. Click to enable.');
      }
    }
  }

  updateToggleUI();

  if (toggleBtn && typeof toggleBtn.addEventListener === 'function') {
    toggleBtn.addEventListener('click', () => {
      hotkeysEnabled = !hotkeysEnabled;
      safeSetStorage(storage, 'mjd_hotkeys_enabled', String(hotkeysEnabled));
      updateToggleUI();
    });
  }

  win.addEventListener('keydown', (e) => {
    if (!hotkeysEnabled) return;
    if (e.isComposing || e.repeat) return;
    if (e.target && (['INPUT', 'TEXTAREA', 'SELECT'].includes(/** @type {HTMLElement} */ (e.target).tagName) || /** @type {HTMLElement} */ (e.target).isContentEditable)) {
      return;
    }
    if (e.ctrlKey || e.altKey || e.metaKey) return;

    const key = e.key;
    if (key === '1') {
      win.location.href = './';
    } else if (key === '2') {
      win.location.href = './experiments';
    } else if (key === '3') {
      win.location.href = './wrong-martin';
    } else if (key === '4') {
      win.location.href = './playlists';
    } else if (key === '5') {
      win.location.href = './consultancy';
    } else if (key === '6') {
      win.location.href = './contact';
    } else if (key === 't' || key === 'T') {
      if (isAcademicMode(doc)) return;
      const themeBtn = doc.getElementById('theme-toggle');
      if (themeBtn) {
        themeBtn.click();
      }
    }
  });
}

/**
 * Normalises the URL path in the browser address bar by removing .html and trailing index.html.
 * @param {Window | null} [win=(typeof window !== 'undefined' ? window : null)]
 */
function cleanIndexUrl(win = (typeof window !== 'undefined' ? window : null)) {
  if (!win || !win.location || !win.history || typeof win.history.replaceState !== 'function') return;
  try {
    const pathname = win.location.pathname || '';
    if (pathname.endsWith('/index.html')) {
      const cleanPath = pathname.replace(/\/index\.html$/, '/') + (win.location.search || '') + (win.location.hash || '');
      win.history.replaceState(null, '', cleanPath);
    } else if (pathname.endsWith('.html')) {
      const cleanPath = pathname.replace(/\.html$/, '') + (win.location.search || '') + (win.location.hash || '');
      win.history.replaceState(null, '', cleanPath);
    }
  } catch {
    // Graceful no-op for file:// or restricted origins
  }
}

/**
 * Initialises back-to-top button handling to smoothly scroll to top without adding #top to the URL.
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 * @param {Window | null} [win=(typeof window !== 'undefined' ? window : null)]
 */
function initBackToTop(doc = (typeof document !== 'undefined' ? document : null), win = (typeof window !== 'undefined' ? window : null)) {
  if (!doc || typeof doc.querySelectorAll !== 'function') return;
  const backToTopLinks = doc.querySelectorAll('a.back-to-top, a[href="#top"]');
  if (!backToTopLinks || backToTopLinks.length === 0) return;

  backToTopLinks.forEach(link => {
    if (!link || typeof link.getAttribute !== 'function' || link.getAttribute('data-back-to-top-bound')) return;
    if (typeof link.setAttribute === 'function') {
      link.setAttribute('data-back-to-top-bound', 'true');
    }

    link.addEventListener('click', (e) => {
      if (e && typeof e.preventDefault === 'function') {
        e.preventDefault();
      }

      if (win) {
        const prefersReduced = win.matchMedia && typeof win.matchMedia === 'function'
          ? Boolean(win.matchMedia('(prefers-reduced-motion: reduce)').matches)
          : false;

        if (typeof win.scrollTo === 'function') {
          try {
            win.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
          } catch {
            win.scrollTo(0, 0);
          }
        }

        if (win.history && typeof win.history.replaceState === 'function' && win.location) {
          try {
            const cleanUrl = (win.location.pathname || '') + (win.location.search || '');
            win.history.replaceState(null, '', cleanUrl);
          } catch {
            // Graceful fallback for restricted origins
          }
        }
      }

      const topTarget = doc.getElementById('top');
      if (topTarget) {
        const hasTabindex = typeof topTarget.hasAttribute === 'function'
          ? topTarget.hasAttribute('tabindex')
          : (typeof topTarget.getAttribute === 'function' ? topTarget.getAttribute('tabindex') !== null : false);
        if (!hasTabindex && typeof topTarget.setAttribute === 'function') {
          topTarget.setAttribute('tabindex', '-1');
        }
        if (typeof topTarget.focus === 'function') {
          try {
            topTarget.focus({ preventScroll: true });
          } catch {
            topTarget.focus();
          }
        }
      }
    });
  });
}

/**
 * Boots the entire application lifecycle concurrently with isolated failure boundaries.
 * @param {Document | null} [doc=(typeof document !== 'undefined' ? document : null)]
 * @param {Storage | null} [storage=(typeof localStorage !== 'undefined' ? localStorage : null)]
 * @param {typeof fetch | null} [customFetch=(typeof fetch !== 'undefined' ? fetch : null)]
 * @param {Window | null} [win=(typeof window !== 'undefined' ? window : null)]
 * @param {Navigator | null} [nav=(typeof navigator !== 'undefined' ? navigator : null)]
 */
async function bootApp(doc = (typeof document !== 'undefined' ? document : null), storage = (typeof localStorage !== 'undefined' ? localStorage : null), customFetch = (typeof fetch !== 'undefined' ? fetch : null), win = (typeof window !== 'undefined' ? window : null), nav = (typeof navigator !== 'undefined' ? navigator : null)) {
  if (!doc) return;
  cleanIndexUrl(win);
  initAcademicMode(doc, storage);
  initTheme(doc, storage);
  initKeyboardNavigation(win, doc, storage);
  initConsultancyVideo(doc);
  initCopyHandle(doc, nav);
  initBackToTop(doc, win);
  initContactForm(doc, customFetch, win);

  await Promise.allSettled([
    loadProjects(doc, customFetch),
    loadWrongMartin(doc, customFetch),
    loadPlaylists(doc, customFetch)
  ]);
}

/* --- DOM Ready Initialisation --- */
if (typeof document !== 'undefined') {
  const getSafeStorage = () => {
    try {
      return typeof localStorage !== 'undefined' ? localStorage : null;
    } catch {
      return null;
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => bootApp(document, getSafeStorage()));
  } else {
    bootApp(document, getSafeStorage());
  }
}

/* --- Node.js Test / Module Exports --- */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ValidationError,
    TransientNetworkError,
    logEvent,
    escapeHtml,
    sanitizeUrl,
    isValidVideoId,
    safeGetStorage,
    safeSetStorage,
    normalizeTheme,
    resolveLinkLabel,
    validateContactPayload,
    fetchWithTimeout,
    fetchJsonWithRetry,
    buildProjectCardHtml,
    buildShortCardHtml,
    buildSubmissionCardHtml,
    buildPlaylistCardHtml,
    swapYoutubeFacade,
    swapSpotifyFacade,
    isAcademicMode,
    initAcademicMode,
    initTheme,
    initCopyHandle,
    initKeyboardNavigation,
    initBackToTop,
    cleanIndexUrl,
    loadProjects,
    renderProjects,
    loadWrongMartin,
    renderWrongMartin,
    loadPlaylists,
    renderPlaylists,
    initConsultancyVideo,
    initContactForm,
    bootApp,
    FALLBACK_PROJECTS,
    FALLBACK_WRONG_MARTIN,
    FALLBACK_PLAYLISTS,
    WEB3FORMS_ENDPOINT,
    WEB3FORMS_ACCESS_KEY
  };
}
