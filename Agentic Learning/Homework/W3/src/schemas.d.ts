import { z } from "zod";
export declare const AIResponseSchema: z.ZodObject<{
    id: z.ZodUUID;
    model: z.ZodString;
    score: z.ZodNumber;
    reasoning: z.ZodString;
    passed: z.ZodBoolean;
}, z.core.$strip>;
export type AIResponse = z.infer<typeof AIResponseSchema>;
//# sourceMappingURL=schemas.d.ts.map