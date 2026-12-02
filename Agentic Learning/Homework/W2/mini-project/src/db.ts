// =============================================================
// db.ts — Singleton Test Result Store
// Topic: The Singleton Pattern
// =============================================================

// export: makes this class available to other files via named import
export class TestDatabase {

    // 'static' means this belongs to the CLASS itself, not any instance.
    // 'private' means it can't be read or set from outside.
    // Starts as null — no instance exists yet when the program loads.
    private static instance: TestDatabase | null = null;

    // 'private constructor' is the first lock of the Singleton pattern.
    // It makes `new TestDatabase()` illegal from outside this class.
    // The ONLY way to get an instance is through getInstance().
    private constructor() {
        // Empty: no setup needed — results array initializes itself below.
    }

    // In-memory store for test results.
    // Each entry records: what prompt was sent, did it pass, and what was the message.
    private results: Array<{ prompt: string; passed: boolean; message: string }> = [];

    // 'public static getInstance()' is the second lock and single entry point.
    // 'static' means you call it on the CLASS: TestDatabase.getInstance()
    // — NOT on an instance: myDb.getInstance() ❌
    // First call → creates and stores the instance.
    // All subsequent calls → returns the already-stored instance.
    public static getInstance(): TestDatabase {
        if (TestDatabase.instance === null) {
            TestDatabase.instance = new TestDatabase();
        }
        return TestDatabase.instance;  // Always the SAME object
    }

    // Appends a new test result to the in-memory results array.
    // Called from testrunner.ts after each test completes.
    public addResult(prompt: string, passed: boolean, message: string) {
        this.results.push({ prompt, passed, message });
    }

    // Iterates through all stored results and prints a formatted summary.
    // 'element.passed' is a boolean — no need to compare it to true explicitly.
    public printSummary() {
        console.log("\n--- TEST SUMMARY ---");
        this.results.forEach(element => {
            if (element.passed) {
                console.log(`✅ PASS | Prompt: "${element.prompt}" | ${element.message}`);
            } else {
                console.log(`❌ FAIL | Prompt: "${element.prompt}" | ${element.message}`);
            }
        });
    }
}