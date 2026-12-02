import { AIResponseSchema } from "./schemas";


export function validateAIResponse(rawJson: unknown){
    const result = AIResponseSchema.safeParse(rawJson);
    if (result.success) {
        return { success: true, data: result.data };
    } else {
        return { success: false, error: result.error };
    }   
}
