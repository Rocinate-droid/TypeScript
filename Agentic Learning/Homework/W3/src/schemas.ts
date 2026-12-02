import {z} from "zod";

export const AIResponseSchema = z.object({
    id: z.uuid(),
    model: z.string(),
    score: z.number().min(0).max(1),
    reasoning: z.string().min(10),
    passed: z.boolean()
})

export type AIResponse = z.infer<typeof AIResponseSchema>;