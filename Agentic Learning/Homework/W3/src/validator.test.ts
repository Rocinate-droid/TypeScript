import { describe, it, expect } from "vitest";
import { validateAIResponse } from "./validator";


describe('AI Response Validation Suite', ()=> {

    it('should pass when valid LLM payload is received', ()=> {
        const result = validateAIResponse({
            id: '123e4567-e89b-12d3-a456-426614174000',
            model: 'gpt-4',
            score: 0.9,
            reasoning: 'This is a valid response',
            passed: true
        })

        expect(result.success).toBe(true);
    })

    it('should fail when score is greater than 1.0 (out of bounds)', () => {
        const result = validateAIResponse({
            id: '123e4567-e89b-12d3-a456-426614174000',
            model: 'gpt-4',
            score: 1.9,
            reasoning: 'This is an invalid response',
            passed: true
        })
        expect(result.success).toBe(false);
    })

    it('should fail when reasoning is too short', () => {
        const result = validateAIResponse({
            id: '123e4567-e89b-12d3-a456-426614174000',
            model: 'gpt-4',
            score: 0,
            reasoning: 'This',
            passed: true
        })
        expect(result.success).toBe(false);
    })
})