import { z } from "zod";

const ImageSchema = z
  .object({
    medium: z.string(),
    original: z.string(),
  })
  .nullable();

const RatingSchema = z.object({
  average: z.number().nullable(),
});

const ScheduleSchema = z.object({
  time: z.string(),
  days: z.array(z.string()),
});

const NetworkSchema = z
  .object({
    id: z.number(),
    name: z.string(),
    country: z
      .object({
        name: z.string(),
        code: z.string(),
      })
      .nullable(),
  })
  .nullable();

export const ShowSchema = z.object({
  id: z.number(),
  name: z.string(),
  summary: z.string().nullable(),
  genres: z.array(z.string()),
  rating: RatingSchema,
  image: ImageSchema,
  schedule: ScheduleSchema,
  network: NetworkSchema,
  premiered: z.string().nullable(),
  ended: z.string().nullable(),
  status: z.string(),
});

export const ShowSearchResultSchema = z.object({
  score: z.number(),
  show: ShowSchema,
});

export const ShowSearchResponseSchema = z.array(ShowSearchResultSchema);

export type Show = z.infer<typeof ShowSchema>;
export type ShowSearchResult = z.infer<typeof ShowSearchResultSchema>;
