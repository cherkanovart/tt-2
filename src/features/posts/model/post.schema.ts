import { z } from 'zod';

export const POST_ID_SCHEMA = z.int().positive().brand<'PostId'>();

export const POST_SCHEMA = z.object({
  id: POST_ID_SCHEMA,
  title: z.string().trim().min(1),
  body: z.string().trim().min(1),
});

export const POST_PREVIEW_SCHEMA = POST_SCHEMA.pick({
  id: true,
  title: true,
}).extend({
  excerpt: POST_SCHEMA.shape.body,
});
