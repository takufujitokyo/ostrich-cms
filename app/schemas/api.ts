import { z } from "zod";
export const apiSchema = z.object({
  name: z.string().min(1),
  endpoint: z.string().min(1),
  description: z.string().min(1),
});

export const apiFieldSchema = z
  .array(
    z.object({
      display_name: z.string().min(1),
      content_id: z.string().min(1),
      field_type: z.string().min(1),
      required: z.boolean(),
    })
  )
  .min(1);

export type ApiSchema = z.infer<typeof apiSchema>;
export type ApiFieldSchema = z.infer<typeof apiFieldSchema>;
