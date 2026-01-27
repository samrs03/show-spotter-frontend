import { z } from "zod";

const ShowSchema = z.object({
  id: z.number(),
  name: z.string(),
  summary: z.string().nullable(),
  genres: z.array(z.string()),
  rating: z.object({
    average: z.number().nullable(),
  }),
  image: z
    .object({
      medium: z.string(),
      original: z.string(),
    })
    .nullable(),
});

export const ShowSearchResultSchema = z.object({
  score: z.number(),
  show: ShowSchema,
});

export const ShowSearchResponseSchema = z.array(ShowSearchResultSchema);

export type Show = z.infer<typeof ShowSchema>;
export type ShowSearchResult = z.infer<typeof ShowSearchResultSchema>;
