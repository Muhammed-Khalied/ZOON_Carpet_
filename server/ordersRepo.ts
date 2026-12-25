import crypto from 'node:crypto';
import { CheckoutOrderInput } from '../shared/schemas';
import { AuthoritativeQuote } from './pricing';

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  status: 'confirmed' | 'preparing' | 'dispatched';
  fulfillmentMode: CheckoutOrderInput['fulfillmentMode'];
  branchId: CheckoutOrderInput['branchId'];
  paymentMethod: CheckoutOrderInput['paymentMethod'];
  customerName: string;
  customerPhoneMasked: string;
  quote: AuthoritativeQuote;
}

// Cryptographically secure order number (replaces predictable Math.random())
export function generateOrderNumber(): string {
  const bytes = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `CZ-${bytes}`;
}

function maskPhone(phone: string): string {
  const clean = phone.replace(/\s+/g, '');
  if (clean.length <= 4) return '****';
  return `${clean.slice(0, 3)}****${clean.slice(-3)}`;
}

/**
 * Parameterized SQL templates for PostgreSQL / pg / Prisma migration.
 * Never concatenate user input into SQL strings.
 */
export const PARAMETERIZED_SQL = {
  INSERT_ORDER: `
    INSERT INTO orders (
      order_number, status, fulfillment_mode, branch_id, payment_method,
      customer_name, customer_phone, delivery_address, notes,
      subtotal_egp, promo_code, promo_discount_egp, delivery_fee_egp, total_egp, items_json
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
    RETURNING order_number, created_at;
  `,
  LIST_ORDERS_BY_CREATED: `
    SELECT order_number, created_at, status, fulfillment_mode, branch_id, payment_method, total_egp
    FROM orders
    ORDER BY created_at DESC
    LIMIT $1 OFFSET $2;
  `,
  LIST_ORDERS_BY_TOTAL: `
    SELECT order_number, created_at, status, fulfillment_mode, branch_id, payment_method, total_egp
    FROM orders
    ORDER BY total_egp DESC
    LIMIT $1 OFFSET $2;
  `,
} as const;

// Bounded in-memory repository for local runtime (caps memory growth under flood)
const MAX_STORED_ORDERS = 1000;
const ordersStore: OrderRecord[] = [];

export function saveOrder(
  input: CheckoutOrderInput,
  quote: AuthoritativeQuote
): OrderRecord {
  const record: OrderRecord = {
    orderNumber: generateOrderNumber(),
    createdAt: new Date().toISOString(),
    status: 'confirmed',
    fulfillmentMode: input.fulfillmentMode,
    branchId: input.branchId,
    paymentMethod: input.paymentMethod,
    customerName: input.customer.fullName,
    customerPhoneMasked: maskPhone(input.customer.phone),
    quote,
  };

  ordersStore.unshift(record);
  if (ordersStore.length > MAX_STORED_ORDERS) {
    ordersStore.length = MAX_STORED_ORDERS;
  }

  return record;
}

export function listOrders(params: {
  limit: number;
  offset: number;
  sort: 'created_desc' | 'total_desc';
}): { total: number; orders: OrderRecord[] } {
  const sorted = [...ordersStore].sort((a, b) => {
    if (params.sort === 'total_desc') {
      return b.quote.total - a.quote.total;
    }
    return b.createdAt.localeCompare(a.createdAt);
  });

  return {
    total: ordersStore.length,
    orders: sorted.slice(params.offset, params.offset + params.limit),
  };
}
