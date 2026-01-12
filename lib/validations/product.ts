import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  price: z.number().min(0, 'Price must be positive'),
  category: z.string().min(2, 'Category is required'),
  images: z.array(z.string().url()).optional(),
  stock: z.number().int().min(0, 'Stock must be a non-negative integer'),
});
