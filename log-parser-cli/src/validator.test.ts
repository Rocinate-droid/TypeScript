import { describe, expect, it } from "vitest";
import { parseLogs2 } from './parser'; 

describe('Log Parse Validation Suite', () => {

    it('should pass with valid file', async () => { 
        const logs = await parseLogs2('sample.log'); 
        
        expect(logs.length).toBe(5); 
    });

    it('should handle invalid file name', async () => {
        const logs = await parseLogs2('invalid.log');
        expect(logs).toEqual([]); 
    });
    
});