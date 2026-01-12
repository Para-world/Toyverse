import { z } from 'zod';

export const orderSchema = z.object({
  user: z.string().min(1, 'User ID is required'),
  items: z.array(
    z.object({
      product: z.string().min(1, 'Product ID is required'),
      quantity: z.number().int().min(1, 'Quantity must be at least 1'),
      price: z.number().min(0, 'Price must be positive'),
    })
  ).min(1, 'Order must contain at least one item'),
  totalAmount: z.number().min(0, 'Total amount must be positive'),
  paymentInfo: z.object({
    id: z.string().optional(),
    status: z.string().optional(),
  }).optional(),
});
