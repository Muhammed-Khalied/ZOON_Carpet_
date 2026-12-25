import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { ZodError } from 'zod';
import {
  CheckoutOrderSchema,
  PaginationQuerySchema,
  PromoCodeInputSchema,
} from '../shared/schemas';
import {
  calculateAuthoritativeQuote,
  lookupPromo,
  PricingError,
} from './pricing';
import { listOrders, saveOrder } from './ordersRepo';
import {
  ALLOWED_ORIGINS,
  adminAuthLimiter,
  checkoutLimiter,
  csrfOriginGuard,
  globalApiLimiter,
  productionErrorHandler,
  promoCheckLimiter,
  requireAdminAuth,
} from './security';

const app = express();
const PORT = Number(process.env.API_PORT || 4000);
const HOST = process.env.API_HOST || '127.0.0.1';

// Trust first proxy hop when deployed behind Cloudflare / Nginx / Load Balancer
app.set('trust proxy', 1);
app.disable('x-powered-by');

// 1. Strict HTTP Security Headers via Helmet
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'https://images.unsplash.com', 'data:'],
        connectSrc: ["'self'"],
        frameAncestors: ["'none'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
      },
    },
    frameguard: { action: 'deny' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    hsts:
      process.env.NODE_ENV === 'production'
        ? { maxAge: 31536000, includeSubDomains: true, preload: true }
        : false,
  })
);

// Additional Permissions-Policy header to disable unused sensitive browser APIs
app.use((_req, res, next) => {
  res.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
  );
  next();
});

// 2. Strict CORS allow-list
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || ALLOWED_ORIGINS.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error('Origin not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Idempotency-Key'],
    credentials: true,
    maxAge: 600,
  })
);

// 3. Strict payload size cap (prevents body-bloat DoS)
app.use(express.json({ limit: '16kb', strict: true }));

// 4. Global rate limiting + anti-CSRF Origin/header guard on API routes
app.use('/api', globalApiLimiter);
app.use('/api', csrfOriginGuard);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'carpet-zoone-api' });
});

// 5. Server-side Promo Validation (rate-limited to stop brute-force enumeration)
app.post('/api/promos/validate', promoCheckLimiter, (req, res) => {
  try {
    const { code } = PromoCodeInputSchema.parse(req.body);
    const rule = lookupPromo(code);
    if (!rule) {
      res.status(404).json({ valid: false, error: 'Promo code is invalid or expired' });
      return;
    }

    res.json({
      valid: true,
      promo: {
        code: rule.code,
        type: rule.type,
        value: rule.value,
      },
    });
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: 'Invalid promo code format' });
      return;
    }
    throw err;
  }
});

// 6. Authoritative Checkout Endpoint — recalculates ALL prices & totals server-side
app.post('/api/orders', checkoutLimiter, (req, res) => {
  try {
    // Rejects any unexpected fields (e.g., forged unitPrice/total/status) via .strict()
    const input = CheckoutOrderSchema.parse(req.body);

    const authoritativeQuote = calculateAuthoritativeQuote(
      input.items,
      input.fulfillmentMode,
      input.promoCode
    );

    const order = saveOrder(input, authoritativeQuote);

    res.status(201).json({
      orderNumber: order.orderNumber,
      status: order.status,
      fulfillmentMode: order.fulfillmentMode,
      branchId: order.branchId,
      paymentMethod: order.paymentMethod,
      quote: order.quote,
    });
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({
        error: 'Validation failed',
        details: err.issues.map((issue) => ({
          path: issue.path.join('.'),
          message: issue.message,
        })),
      });
      return;
    }
    if (err instanceof PricingError) {
      res.status(400).json({ error: err.message });
      return;
    }
    throw err;
  }
});

// 7. RBAC Protected Admin Orders Route (strict pagination & sort allow-list)
app.get('/api/admin/orders', adminAuthLimiter, requireAdminAuth, (req, res) => {
  try {
    const query = PaginationQuerySchema.parse(req.query);
    const result = listOrders(query);
    res.json(result);
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: 'Invalid pagination or sort parameters' });
      return;
    }
    throw err;
  }
});

// 404 fallback
app.use((_req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Centralized production error handler (never leaks stack traces)
app.use(productionErrorHandler);

const server = app.listen(PORT, HOST, () => {
  console.log(`Carpet Zoone hardened API listening on http://${HOST}:${PORT}`);
});

// Slow-loris & connection-exhaustion mitigation timeouts
server.headersTimeout = 10_000; // 10s max to receive headers
server.requestTimeout = 15_000; // 15s max total request duration
server.keepAliveTimeout = 5_000;
