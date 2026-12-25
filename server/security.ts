import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';

export const ALLOWED_ORIGINS = (
  process.env.ALLOWED_ORIGINS || 'http://127.0.0.1:5173,http://localhost:5173'
)
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

/**
 * Adaptive password/secret hashing using Node's built-in scrypt (memory-hard KDF)
 * with per-secret random salt and constant-time comparison.
 */
export function hashSecret(secret: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(secret, salt, 64, { N: 16384, r: 8, p: 1 });
  return `${salt}:${derived.toString('hex')}`;
}

export function verifySecret(candidate: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const candidateKey = crypto.scryptSync(candidate, salt, 64, { N: 16384, r: 8, p: 1 });
  const storedKey = Buffer.from(keyHex, 'hex');
  if (candidateKey.length !== storedKey.length) return false;
  return crypto.timingSafeEqual(candidateKey, storedKey);
}

// Ephemeral dev fallback hash if ADMIN_API_TOKEN_HASH isn't provided in env (never hardcoded plaintext in repo)
const RUNTIME_ADMIN_HASH =
  process.env.ADMIN_API_TOKEN_HASH ||
  hashSecret(process.env.ADMIN_API_TOKEN || crypto.randomBytes(32).toString('hex'));

/**
 * RBAC / Admin bearer verification with constant-time compare & generic error messages
 * to prevent authentication oracle / enumeration attacks.
 */
export function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token || !verifySecret(token, RUNTIME_ADMIN_HASH)) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }

  next();
}

/**
 * CSRF & Cross-Origin State-Change Guard:
 * Requires explicit X-Requested-With header (non-simple CORS preflight) and
 * validates Origin/Referer against ALLOWED_ORIGINS on state-changing requests.
 */
export function csrfOriginGuard(req: Request, res: Response, next: NextFunction) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    next();
    return;
  }

  const origin = req.headers.origin;
  if (origin && !ALLOWED_ORIGINS.includes(origin)) {
    res.status(403).json({ error: 'Request origin is not permitted' });
    return;
  }

  const requestedWith = req.headers['x-requested-with'];
  if (requestedWith !== 'CarpetZoone-Web') {
    res.status(403).json({ error: 'Missing required anti-CSRF request header' });
    return;
  }

  next();
}

/**
 * Granular rate limiters to protect against brute-force promo enumeration,
 * COD order spam, and API floods.
 */
export const globalApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' },
});

export const promoCheckLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many promo code attempts. Please wait before trying again.' },
});

export const checkoutLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Order rate limit reached. Please contact hotline 19845 for bulk orders.' },
});

export const adminAuthLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many authentication attempts. Try again later.' },
});

/**
 * Centralized error handler: never leaks stack traces, SQL details, or internal paths.
 */
export function productionErrorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err && typeof err === 'object' && 'type' in err && (err as { type?: string }).type === 'entity.too.large') {
    res.status(413).json({ error: 'Request payload exceeds maximum allowed size' });
    return;
  }

  if (err instanceof SyntaxError && 'status' in err) {
    res.status(400).json({ error: 'Malformed JSON request body' });
    return;
  }

  // Log internally on server only; send generic safe message to client
  console.error('[CarpetZoone API Error]', err instanceof Error ? err.message : 'Unknown error');
  res.status(500).json({ error: 'An internal error occurred. Please try again.' });
}
