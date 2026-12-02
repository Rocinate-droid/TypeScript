// =============================================================
// aiClient.ts — AI Model Contract & Mock Implementation
// Topic: Classes & Interfaces
// =============================================================

// INTERFACE: Defines the CONTRACT that any AI client must follow.
// Any class that implements this must have a modelName and a complete() method.
// This makes our test harness provider-agnostic (OpenAI, Gemini, Claude, etc.)
export interface AIClient {
    modelName: string,
    complete(prompt: string): Promise<string>   // Always async — returns a Promise
}

// CLASS: A mock implementation of AIClient used for testing.
// 'implements AIClient' means TypeScript will enforce the contract above.
export class MockAIClient implements AIClient {
    modelName: string;  // Satisfies the interface requirement

    // constructor: runs once when `new MockAIClient(...)` is called
    constructor(modelName: string) {
        this.modelName = modelName;  // 'this' refers to the current instance
    }

    // Simulates a slow network call to an AI provider (e.g., an LLM API)
    async complete(prompt: string): Promise<string> {
        // new Promise wraps a callback that controls success (resolve) or failure (reject)
        return new Promise((resolve, reject) => {
            // setTimeout simulates a 1-second network delay (like a real API call)
            setTimeout(() => {
                if (prompt === "") {
                    // REJECT: throws an error that will be caught by try/catch in the caller
                    reject(new Error("Prompt cannot be empty!"));
                } else {
                    // RESOLVE: returns the successful "AI response" string
                    resolve(`AI says: "Summary of '${prompt}'"`)
                }
            }, 1000)
        })
    }
}
