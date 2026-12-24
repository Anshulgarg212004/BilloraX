
import { z } from 'zod';

export const createBusinessSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Business name must be at least 2 characters')
    .max(100, 'Business name is too long'),

  email: z
    .string()
    .trim()
    .email('Invalid business email')
    .toLowerCase()
    .optional()
    .or(z.literal('')),

  phone: z
    .string()
    .trim()
    .max(15, 'Phone number is too long')
    .optional(),

  address: z
    .string()
    .trim()
    .max(300, 'Address is too long')
    .optional(),

  gstNumber: z
    .string()
    .trim()
    .toUpperCase()
    .regex(
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/,
      'Invalid GST number'
    )
    .optional()
    .or(z.literal('')),
});

export type CreateBusinessInput = z.infer<
  typeof createBusinessSchema
>;



export const updateBusinessSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Business name must be at least 2 characters')
    .max(100, 'Business name is too long')
    .optional(),

  email: z
    .string()
    .trim()
    .email('Invalid business email')
    .toLowerCase()
    .optional()
    .or(z.literal('')),

  phone: z
    .string()
    .trim()
    .max(15, 'Phone number is too long')
    .optional(),

  address: z
    .string()
    .trim()
    .max(300, 'Address is too long')
    .optional(),

  gstNumber: z
    .string()
    .trim()
    .toUpperCase()
    .regex(
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/,
      'Invalid GST number'
    )
    .optional()
    .or(z.literal('')),
}).refine(
  (data) => Object.keys(data).length > 0,
  'At least one field is required'
);

export type UpdateBusinessInput = z.infer<
  typeof updateBusinessSchema
>;
