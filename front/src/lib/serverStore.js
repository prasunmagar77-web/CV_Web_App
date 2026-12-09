import crypto from 'crypto';
import fs from 'fs';
import { NextResponse } from 'next/server';

const STORE_PATH = '/tmp/draftwell-store.json';

function getSessionSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim()) {
    return process.env.SESSION_SECRET.trim();
  }
  if (!globalThis.__draftwellSessionSecret) {
    globalThis.__draftwellSessionSecret = crypto.randomBytes(32).toString('hex');
  }
  return globalThis.__draftwellSessionSecret;
}

export function hashPassword(password, salt) {
  const usedSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, usedSalt, 64).toString('hex');
  return `${usedSalt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (typeof storedHash !== 'string') return false;
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, key] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function createToken(userId) {
  const payload = Buffer.from(
    JSON.stringify({ uid: userId, iat: Date.now() }),
    'utf8'
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyToken(token) {
  if (typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return typeof parsed.uid === 'string' ? parsed.uid : null;
  } catch {
    return null;
  }
}

export function computeCompletion(data) {
  let score = 0;
  const p = data?.personal || {};
  if (p.fullName?.trim()) score += 12;
  if (p.jobTitle?.trim()) score += 8;
  if (p.email?.trim()) score += 8;
  if (p.phone?.trim() || p.location?.trim()) score += 7;
  if (data?.summary?.trim().length >= 30) score += 15;
  if (
    Array.isArray(data?.experience) &&
    data.experience.some((e) => e.company?.trim() && e.role?.trim())
  ) {
    score += 20;
  }
  if (Array.isArray(data?.education) && data.education.some((e) => e.institution?.trim())) {
    score += 12;
  }
  if (
    Array.isArray(data?.skills) &&
    data.skills.some((s) => Array.isArray(s.items) && s.items.length > 0)
  ) {
    score += 10;
  }
  if ((data?.projects?.length || 0) > 0 || (data?.certifications?.length || 0) > 0) {
    score += 5;
  }
  if ((data?.languages?.length || 0) > 0 || (data?.references?.length || 0) > 0) {
    score += 3;
  }
  return Math.min(100, score);
}

export function buildStarterResumes(userId, fullName, email) {
  const now = Date.now();
  const primaryData = {
    personal: {
      fullName: fullName || 'Alex Morgan',
      jobTitle: 'Senior Product Designer',
      email: email || 'alex.morgan@draftwell.app',
      phone: '+1 (415) 732-9014',
      location: 'San Francisco, CA',
      website: 'alexmorgan.design',
      linkedin: 'linkedin.com/in/alexmorgan',
    },
    summary:
      'Product designer with 6+ years crafting B2B SaaS tools, design systems, and high-throughput workflows. Led end-to-end redesign of enterprise reporting suites serving 90,000+ weekly active teams.',
    experience: [
      {
        id: 'exp-seed-1',
        company: 'Linearity Cloud',
        role: 'Senior Product Designer',
        location: 'San Francisco, CA',
        startDate: 'Feb 2023',
        endDate: 'Present',
        current: true,
        highlights: [
          'Redesigned multi-workspace permissions and audit interface, cutting enterprise admin setup time by 42%.',
          'Maintained a 64-component React & Next.js + Figma token system adopted across 5 engineering squads.',
        ],
      },
      {
        id: 'exp-seed-2',
        company: 'Verve Analytics',
        role: 'Product Designer',
        location: 'Seattle, WA',
        startDate: 'Jul 2020',
        endDate: 'Jan 2023',
        current: false,
        highlights: [
          'Shipped self-serve SQL query builder and scheduled CSV exports used by 1,800+ analyst accounts.',
          'Conducted 45+ customer usability sessions to refine onboarding checklists and activation.',
        ],
      },
    ],
    education: [
      {
        id: 'edu-seed-1',
        institution: 'University of California, Berkeley',
        degree: 'B.A.',
        field: 'Cognitive Science',
        location: 'Berkeley, CA',
        startDate: '2016',
        endDate: '2020',
        gpa: '3.82 / 4.0',
      },
    ],
    skills: [
      {
        id: 'sk-seed-1',
        category: 'Design & Research',
        items: ['Product Strategy', 'Design Systems', 'Information Architecture', 'Usability Testing'],
      },
      {
        id: 'sk-seed-2',
        category: 'Technical',
        items: ['Figma', 'Next.js', 'JavaScript', 'Tailwind CSS', 'HTML / CSS'],
      },
    ],
    projects: [
      {
        id: 'prj-seed-1',
        name: 'OpenGrid Layout Spec',
        role: 'Author',
        link: 'alexmorgan.design/opengrid',
        startDate: '2024',
        endDate: '2024',
        description: 'Print-accurate 8px baseline spacing specification for web document editors.',
      },
    ],
    certifications: [
      {
        id: 'cert-seed-1',
        name: 'WCAG 2.2 Accessibility Specialist',
        issuer: 'IAAP',
        date: '2023',
        credentialId: 'IAAP-99312',
      },
    ],
    languages: [
      { id: 'lang-seed-1', language: 'English', proficiency: 'Native' },
      { id: 'lang-seed-2', language: 'Spanish', proficiency: 'Conversational' },
    ],
    references: [],
  };

  const atsData = {
    personal: {
      fullName: fullName || 'Alex Morgan',
      jobTitle: 'Staff UX Engineer',
      email: email || 'alex.morgan@draftwell.app',
      phone: '+1 (415) 732-9014',
      location: 'San Francisco, CA',
      website: 'alexmorgan.design',
      linkedin: 'linkedin.com/in/alexmorgan',
    },
    summary:
      'Frontend-focused UX engineer specializing in accessible Next.js applications, rich document editors, and sub-100ms interaction latency.',
    experience: [
      {
        id: 'exp-seed-3',
        company: 'Linearity Cloud',
        role: 'Senior Product Designer',
        location: 'San Francisco, CA',
        startDate: 'Feb 2023',
        endDate: 'Present',
        current: true,
        highlights: [
          'Built production Next.js prototype components directly in JavaScript and Tailwind CSS.',
        ],
      },
    ],
    education: [
      {
        id: 'edu-seed-2',
        institution: 'University of California, Berkeley',
        degree: 'B.A.',
        field: 'Cognitive Science',
        location: 'Berkeley, CA',
        startDate: '2016',
        endDate: '2020',
        gpa: '',
      },
    ],
    skills: [
      {
        id: 'sk-seed-3',
        category: 'Frontend Engineering',
        items: ['Next.js', 'JavaScript', 'Tailwind CSS', 'Accessibility'],
      },
    ],
    projects: [],
    certifications: [],
    languages: [],
    references: [],
  };

  return [
    {
      id: `res-${crypto.randomUUID().slice(0, 8)}`,
      userId,
      title: 'Senior Product Designer — 2026',
      templateId: 'executive-slate',
      accentColor: '#2563EB',
      completion: computeCompletion(primaryData),
      updatedAt: new Date(now - 1000 * 60 * 95).toISOString(),
      createdAt: new Date(now - 1000 * 60 * 60 * 24 * 6).toISOString(),
      data: primaryData,
    },
    {
      id: `res-${crypto.randomUUID().slice(0, 8)}`,
      userId,
      title: 'UX Engineer — ATS Application',
      templateId: 'ats-precision',
      accentColor: '#0F172A',
      completion: computeCompletion(atsData),
      updatedAt: new Date(now - 1000 * 60 * 60 * 28).toISOString(),
      createdAt: new Date(now - 1000 * 60 * 60 * 24 * 12).toISOString(),
      data: atsData,
    },
  ];
}

function createInitialStore() {
  const demoUserId = 'user-demo-alex';
  const demoUser = {
    id: demoUserId,
    name: 'Alex Morgan',
    email: 'alex.morgan@draftwell.app',
    passwordHash: hashPassword('Draftwell2026!'),
    roleTitle: 'Senior Product Designer',
    plan: 'Pro',
    defaultTemplate: 'executive-slate',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
  };

  return {
    users: [demoUser],
    resumes: buildStarterResumes(demoUserId, demoUser.name, demoUser.email),
  };
}

export function getStore() {
  if (globalThis.__draftwellStore) {
    return globalThis.__draftwellStore;
  }
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.users) && Array.isArray(parsed.resumes)) {
        globalThis.__draftwellStore = parsed;
        return parsed;
      }
    }
  } catch {
    // Fallback to initial store
  }
  const initial = createInitialStore();
  globalThis.__draftwellStore = initial;
  saveStore(initial);
  return initial;
}

export function saveStore(state) {
  globalThis.__draftwellStore = state;
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(state, null, 2), 'utf8');
  } catch {
    // Ignore disk write failure on read-only environments
  }
}

export function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    roleTitle: user.roleTitle,
    plan: user.plan,
    defaultTemplate: user.defaultTemplate,
    createdAt: user.createdAt,
  };
}

export function extractTokenFromRequest(req) {
  const authHeader = req.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookieVal = req.cookies?.get('draftwell_token')?.value;
  if (cookieVal) {
    return decodeURIComponent(cookieVal);
  }
  return null;
}

export function verifyCsrfForCookieMutation(req) {
  const authHeader = req.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return true;
  }
  if (req.headers.get('x-requested-with')) {
    return true;
  }
  const origin = req.headers.get('origin');
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
  if (origin && host) {
    try {
      return new URL(origin).host === host;
    } catch {
      return false;
    }
  }
  return false;
}

export function requireAuthUser(req, { requireCsrf = false } = {}) {
  if (requireCsrf && !verifyCsrfForCookieMutation(req)) {
    return {
      error: NextResponse.json({ message: 'Forbidden request origin.' }, { status: 403 }),
    };
  }
  const token = extractTokenFromRequest(req);
  if (!token) {
    return {
      error: NextResponse.json({ message: 'Authentication required.' }, { status: 401 }),
    };
  }
  const userId = verifyToken(token);
  if (!userId) {
    return {
      error: NextResponse.json({ message: 'Session expired or invalid.' }, { status: 401 }),
    };
  }
  const store = getStore();
  const user = store.users.find((u) => u.id === userId);
  if (!user) {
    return {
      error: NextResponse.json({ message: 'Account not found.' }, { status: 401 }),
    };
  }
  return { user, store };
}

export async function parseJsonBody(req) {
  try {
    const body = await req.json();
    if (body && typeof body === 'object' && !Array.isArray(body)) {
      return { body };
    }
    return { error: NextResponse.json({ message: 'Invalid JSON object.' }, { status: 400 }) };
  } catch {
    return { error: NextResponse.json({ message: 'Invalid JSON request body.' }, { status: 400 }) };
  }
}

export function setSessionCookie(req, res, token, maxAgeSeconds) {
  const forwardedProto = req.headers.get('x-forwarded-proto') || '';
  const isHttps = forwardedProto.includes('https') || req.url.startsWith('https://');
  if (isHttps) {
    res.headers.append(
      'Set-Cookie',
      `draftwell_token=${encodeURIComponent(token)}; Path=/; Max-Age=${maxAgeSeconds}; HttpOnly; Secure; SameSite=None; Partitioned`
    );
  } else {
    res.headers.append(
      'Set-Cookie',
      `draftwell_token=${encodeURIComponent(token)}; Path=/; Max-Age=${maxAgeSeconds}; HttpOnly; SameSite=Lax`
    );
  }
}

export function clearSessionCookie(req, res) {
  const forwardedProto = req.headers.get('x-forwarded-proto') || '';
  const isHttps = forwardedProto.includes('https') || req.url.startsWith('https://');
  if (isHttps) {
    res.headers.append(
      'Set-Cookie',
      'draftwell_token=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=None; Partitioned'
    );
  } else {
    res.headers.append('Set-Cookie', 'draftwell_token=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax');
  }
}
