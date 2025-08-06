import { z } from "zod";

export const inventarisSchema = z.object({
  ingredientName: z.string(),
  weight: z.string(),
  unit: z.string(),
  category: z.string(),
  price: z.string(),
  source: z.string(),
  storageLocation: z.string(),
});

export const menuUsageSchema = z.object({
  menuId: z.string(),
  quantity: z.string(),
  notes: z.string(),
});
