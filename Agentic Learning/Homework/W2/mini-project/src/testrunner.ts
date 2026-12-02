// =============================================================
// testRunner.ts — Main Test Orchestrator
// Topics: async/await, try/catch, ES Module imports, Singleton
// =============================================================

// NAMED IMPORT (type only): imports AIClient purely as a TypeScript type.
// 'import type' is stripped at compile time — zero runtime cost.
// Required by nodenext module mode for type-only imports.
import type { AIClient } from './aiClient.js';

import { AIFactory } from './aiFactory.js';


// DEFAULT IMPORT: no curly braces needed — matches the `export default` in logger.ts
import TestLogger from './logger.js';

// NAMED IMPORT: the Singleton test result store
import { TestDatabase } from './db.js';

// Singleton in action: no matter how many times this runs or how many files
// import TestDatabase, getInstance() always returns the SAME object.
// This single `db` reference is shared across ALL runTest() calls below.
const db = TestDatabase.getInstance();

// async function: can use 'await' inside — suspends only THIS function, not all of Node.js
async function runTest(client: AIClient, prompt: string) {

    // Create a logger instance with a prefix label for this test run
    const logger = new TestLogger("GPT");

    try {
        // await PAUSES here until the Promise from complete() resolves or rejects.
        // If it resolves → result holds the AI response string
        // If it rejects → execution jumps to the catch block below
        const result = await client.complete(prompt);

        // Log the actual AI response on success
        logger.log(result);

        // Record the PASS result into the singleton store
        db.addResult(prompt, true, result);

    } catch (error) {
        // catch receives the rejected Error object.
        // 'as Error' is a type assertion — tells TypeScript to treat it as an Error type
        // so we can safely access .message
        logger.error((error as Error).message);

        // Record the FAIL result into the singleton store
        db.addResult(prompt, false, (error as Error).message);
    }
}

// Create a single MockAIClient instance — the "AI provider" for our tests
const client = AIFactory.createClient("gpt");

// Test Case 1: Valid prompt → Promise resolves → logger.log() fires
runTest(client, "Summarize bug #42");

// Test Case 2: Empty prompt → Promise rejects → logger.error() fires via catch
runTest(client, "");

// Both runTest() calls above are async and take ~1 second each.
// setTimeout of 2000ms ensures both have finished before we print the summary.
// db.printSummary() reads from the SAME singleton instance both tests wrote to.
setTimeout(() => db.printSummary(), 2000);
