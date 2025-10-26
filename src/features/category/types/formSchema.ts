import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
});

export type CategorySchema = z.infer<typeof categorySchema>;

export const categoryDefaultValues: CategorySchema = {
  name: "",
  description: "",
};
