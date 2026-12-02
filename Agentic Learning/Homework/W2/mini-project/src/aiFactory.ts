// =============================================================
// aiFactory.ts — AI Client Factory
// Topic: The Factory Pattern & Loose Coupling
// =============================================================

// NAMED IMPORT (type only): imports the AIClient interface purely as a type.
// Stripped at compile-time by nodenext module resolution.
import type { AIClient } from './aiClient.js';

// NAMED IMPORT (value): imports the concrete class instantiated inside the factory.
// Callers outside this file never need to import or know about MockAIClient!
import { MockAIClient } from './aiClient.js';

// THE FACTORY CLASS:
// Centralizes the creation logic for AI clients.
// External modules (like testrunner.ts) ask the factory for a client,
// leaving the factory in charge of how it is constructed and configured.
export class AIFactory {

    // STATIC FACTORY METHOD:
    // - 'static': can be called directly on the class blueprint (AIFactory.createClient(...))
    // - Parameter 'modelType: "gpt" | "claude"': TypeScript union type restricting input
    //   to only valid supported strings (gives IDE autocomplete + compile-time checks)
    // - Return type 'AIClient': returns the abstract INTERFACE, not the concrete class.
    //   This ensures callers depend on the contract, not the implementation.
    public static createClient(modelType: "gpt" | "claude"): AIClient {
        if (modelType === "gpt") {
            // Instantiates and configures a GPT mock client
            return new MockAIClient("GPT-4o");
        } else if (modelType === "claude") {
            // Instantiates and configures a Claude mock client
            return new MockAIClient("Claude 3.5");
        } else {
            // Fallback safety for unsupported types
            throw new Error(`Unknown model type: ${modelType}`);
        }
    }
}
