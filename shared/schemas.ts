import { z } from 'zod';

export const MAX_ITEM_QUANTITY = 20;
export const MAX_CART_ITEMS = 30;
export const MAX_PAGE_LIMIT = 50;

// Strict allow-lists (enums)
export const CategoryIdSchema = z.enum([
  'hot-deals',
  'soft-line',
  'trendy',
  'goldy',
  'divan',
  'rocket',
  'granada',
  'velvet',
  'kapo',
  'merkan',
  'nano',
  'wakanda',
]);

export const FulfillmentModeSchema = z.enum(['delivery', 'pickup']);

export const PaymentMethodSchema = z.enum(['cod', 'card']);

export const BranchIdSchema = z.enum([
  'new-cairo',
  'nasr-city',
  'sheikh-zayed',
  'alexandria-smouha',
]);

export const AddonIdSchema = z.enum([
  'anti-slip-pad',
  'stain-guard-spray',
  'express-roll-delivery',
]);

// Minimal stored cart reference — NEVER store or trust prices in localStorage or client payloads
export const CartItemRefSchema = z
  .object({
    productId: z
      .string()
      .min(2)
      .max(64)
      .regex(/^[a-z0-9-]+$/, 'Invalid product identifier'),
    sizeId: z
      .string()
      .min(2)
      .max(32)
      .regex(/^[a-z0-9-]+$/, 'Invalid size identifier'),
    roomBundle: z.boolean(),
    addonIds: z.array(AddonIdSchema).max(3),
    quantity: z.number().int().min(1).max(MAX_ITEM_QUANTITY),
  })
  .strict();

export const StoredCartSchema = z.array(CartItemRefSchema).max(MAX_CART_ITEMS);

export const PromoCodeInputSchema = z
  .object({
    code: z
      .string()
      .trim()
      .min(3)
      .max(24)
      .regex(/^[A-Za-z0-9_-]+$/, 'Promo code contains invalid characters'),
  })
  .strict();

// Egyptian mobile (010/011/012/015 + 8 digits) or E.164 international format
const PHONE_REGEX = /^(\+?20)?0?1[0125][0-9]{8}$|^\+[1-9][0-9]{7,14}$/;

export const CheckoutOrderSchema = z
  .object({
    items: z.array(CartItemRefSchema).min(1).max(MAX_CART_ITEMS),
    fulfillmentMode: FulfillmentModeSchema,
    branchId: BranchIdSchema,
    paymentMethod: PaymentMethodSchema,
    promoCode: z
      .string()
      .trim()
      .min(3)
      .max(24)
      .regex(/^[A-Za-z0-9_-]+$/)
      .optional(),
    customer: z
      .object({
        fullName: z
          .string()
          .trim()
          .min(2, 'Please enter your full name')
          .max(80, 'Name is too long')
          .regex(/^[\p{L}\p{N}\s.'-]+$/u, 'Name contains disallowed characters'),
        phone: z
          .string()
          .trim()
          .regex(PHONE_REGEX, 'Enter a valid mobile number (e.g. 01012345678)'),
        address: z.string().trim().max(250, 'Address is too long').optional(),
        notes: z.string().trim().max(200, 'Notes are too long').optional(),
      })
      .strict(),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (data.fulfillmentMode === 'delivery') {
      const addr = data.customer.address?.trim() ?? '';
      if (addr.length < 5) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['customer', 'address'],
          message: 'Delivery address must be at least 5 characters',
        });
      }
    }
  });

export const PaginationQuerySchema = z
  .object({
    limit: z.coerce.number().int().min(1).max(MAX_PAGE_LIMIT).default(20),
    offset: z.coerce.number().int().min(0).max(10000).default(0),
    sort: z.enum(['created_desc', 'total_desc']).default('created_desc'),
  })
  .strict();

export type CartItemRef = z.infer<typeof CartItemRefSchema>;
export type CheckoutOrderInput = z.infer<typeof CheckoutOrderSchema>;
