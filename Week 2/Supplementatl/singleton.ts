// ==========================================================
// Singleton Design Pattern in TypeScript
// ==========================================================
// Purpose: Ensures a class has ONLY ONE instance throughout the application's lifecycle
// and provides a global access point to that single instance.

class Database {
    // 1. Static field to hold the single cached instance of the class
    private static instance: Database;

    // 2. Private constructor: Prevents direct instantiation from outside using `new Database()`
    private constructor() {
        console.log('Database connection initialized.');
    }

    // 3. Static factory method: Controls access to the single instance (Lazy Initialization)
    public static getInstance(): Database {
        // Create the instance only on the first call
        if (!Database.instance) {
            // Note: In multi-threaded languages (e.g., Java, C#), double-checked locking
            // with thread locks is required here. Since JavaScript/TypeScript runs on a
            // single-threaded event loop, this simple null check is completely safe.
            Database.instance = new Database();
        }
        // Always return the single cached instance
        return Database.instance;
    }

    // Instance method
    public query(sql: string): void {
        console.log(`Executing SQL Query: ${sql}`);
    }
}

// ==========================================================
// Usage Example
// ==========================================================

class Application {
    public runQueries(): void {
        // In TypeScript, use `const` or `let` to declare variables
        const foo = Database.getInstance();
        foo.query('SELECT * FROM users');

        const bar = Database.getInstance();
        bar.query('SELECT * FROM products');

        // Verification: Both variables point to the EXACT same object in memory
        console.log('Are foo and bar the exact same instance?', foo === bar); // true
    }
}

// Instantiate and run
const app = new Application();
app.runQueries();

// Direct instantiation is blocked by TypeScript at compile-time:
// const db = new Database(); // Error: Constructor of class 'Database' is private and only accessible within the class declaration.



