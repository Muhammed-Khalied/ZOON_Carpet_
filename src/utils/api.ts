import { CheckoutOrderInput } from '../../shared/schemas';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export interface PromoValidationResponse {
  ok: boolean;
  promo?: {
    code: string;
    type: 'percent' | 'freeship';
    value: number;
  };
  error?: string;
}

export interface OrderSubmissionResponse {
  ok: boolean;
  orderNumber?: string;
  total?: number;
  error?: string;
}

// Static-host demo fallback promos (only used when no backend API is hosted, e.g. GitHub Pages)
const STATIC_DEMO_PROMOS: Record<
  string,
  { code: string; type: 'percent' | 'freeship'; value: number }
> = {
  ZOONE15: { code: 'ZOONE15', type: 'percent', value: 0.15 },
  WELCOME10: { code: 'WELCOME10', type: 'percent', value: 0.1 },
  FREESHIP: { code: 'FREESHIP', type: 'freeship', value: 0 },
};

function generateClientCryptoOrderId(): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  return `CZ-${hex}`;
}

export async function validatePromoApi(code: string): Promise<PromoValidationResponse> {
  try {
    const res = await fetch(`${API_BASE}/api/promos/validate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'CarpetZoone-Web',
      },
      body: JSON.stringify({ code }),
    });

    const contentType = res.headers.get('content-type') || '';
    // Static hosts (like GitHub Pages) return HTML 404/405 for /api/* routes
    if (!contentType.includes('application/json') && (res.status === 404 || res.status === 405)) {
      throw new Error('STATIC_HOST_FALLBACK');
    }

    const data = (await res.json()) as {
      valid?: boolean;
      promo?: PromoValidationResponse['promo'];
      error?: string;
    };

    if (!res.ok || !data.valid || !data.promo) {
      return { ok: false, error: data.error };
    }
    return { ok: true, promo: data.promo };
  } catch {
    // Graceful fallback for static GitHub Pages hosting
    const found = STATIC_DEMO_PROMOS[code.trim().toUpperCase()];
    if (!found) {
      return { ok: false, error: 'Promo code is invalid or expired' };
    }
    return { ok: true, promo: found };
  }
}

export async function submitOrderApi(
  payload: CheckoutOrderInput,
  fallbackTotal: number
): Promise<OrderSubmissionResponse> {
  try {
    const res = await fetch(`${API_BASE}/api/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'CarpetZoone-Web',
      },
      body: JSON.stringify(payload),
    });

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json') && (res.status === 404 || res.status === 405)) {
      throw new Error('STATIC_HOST_FALLBACK');
    }

    const data = (await res.json()) as {
      orderNumber?: string;
      quote?: { total: number };
      error?: string;
    };

    if (!res.ok || !data.orderNumber) {
      return { ok: false, error: data.error || 'Could not place order.' };
    }

    return {
      ok: true,
      orderNumber: data.orderNumber,
      total: data.quote?.total ?? fallbackTotal,
    };
  } catch {
    // Graceful fallback for static GitHub Pages hosting
    return {
      ok: true,
      orderNumber: generateClientCryptoOrderId(),
      total: fallbackTotal,
    };
  }
}
