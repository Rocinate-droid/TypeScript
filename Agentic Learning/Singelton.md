# Design Patterns: The Singleton Pattern

## 1. What is a Singleton?
The **Singleton Pattern** is a creational design pattern that ensures a class has **only one instance** throughout the entire lifecycle of an application and provides a **single global point of access** to that instance.

---

## 2. Real-World Analogy: The Wine Cellar / Central Vault
Imagine a high-end restaurant with a secure wine cellar:
* There is only **one** wine cellar in the building.
* Individual waiters and chefs are **not allowed** to build their own wine cellars (`new WineCellar()` is forbidden).
* If a waiter needs a bottle, they must ask the **Cellar Master** (`WineCellar.getInstance()`).
* If the cellar isn't set up yet, the Cellar Master sets it up once. Every subsequent request hands access to the **exact same cellar**.

---

## 3. The "Two Locks & One Key" Architecture
A true Singleton relies on three essential elements in TypeScript:

| Element | Modifier | Purpose |
| :--- | :--- | :--- |
| **1. The Store** | `private static instance` | Holds the single created object in memory (or `null` before first use). |
| **2. The Lock** | `private constructor()` | Blocks outside code from calling `new MyClass()`. |
| **3. The Key** | `public static getInstance()` | The only gatekeeper allowed to call the constructor and return the instance. |

---

## 4. How It Works Under the Hood

```
                    ┌───────────────────────────────┐
                    │  Caller: MyClass.getInstance() │
                    └──────────────┬────────────────┘
                                   │
                         Is instance null?
                                  / \
                            YES  /   \  NO
                                /     \
       ┌───────────────────────┐       └─────────────────────────┐
       │ Create new instance   │                                 │
       │ (Call private ctor)   │                                 │
       └───────────┬───────────┘                                 │
                   │                                             │
       ┌───────────▼───────────┐                                 │
       │ Store in static field │                                 │
       └───────────┬───────────┘                                 │
                   │                                             │
                   └───────────────► Return Instance ◄───────────┘
```

---

## 5. TypeScript Reference Implementation

```typescript
class DatabaseConnection {
  // Lock 1: Holds the one and only instance
  private static instance: DatabaseConnection | null = null;
  private isConnected: boolean = false;

  // Lock 2: Constructor is private so `new DatabaseConnection()` is forbidden
  private constructor() {
    this.isConnected = true;
    console.log("⚡ Establishing single database connection pool...");
  }

  // The Key: Global static accessor
  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  public query(sql: string): void {
    console.log(`Executing SQL query: "${sql}" on connection status: ${this.isConnected}`);
  }
}

// ❌ COMPILE ERROR:
// const conn = new DatabaseConnection(); 
// Error: Constructor of class 'DatabaseConnection' is private and only accessible within the class declaration.

// ✅ CORRECT USAGE:
const db1 = DatabaseConnection.getInstance();
const db2 = DatabaseConnection.getInstance();

db1.query("SELECT * FROM users");

// Verification that both variables point to the exact same memory address:
console.log(db1 === db2); // true
```

---

## 6. Why is the Constructor `private`?
* If the constructor were `public`, any file or developer could run `new DatabaseConnection()` at will.
* That would spawn multiple independent objects, leading to:
  * Duplicate open connections / socket leaks.
  * Inconsistent states across different parts of the application.
  * Completely defeating the Singleton design pattern.
* Marking it `private` enforces the single instance rule at **compile time**.

---

## 7. Why Use Singletons in Backend & AI-SDET Architecture?

1. **Shared Connection Pools:** Database drivers, Redis clients, and HTTP/gRPC connection pools should be initialized once and reused across requests.
2. **AI Model / SDK Clients:** Reusing authenticated API clients (e.g., OpenAI/Anthropic/Gemini clients) rather than re-instantiating connections on every call.
3. **Central Configuration & Environment Managers:** Guaranteeing that all modules read from the exact same parsed configuration object.
4. **Central Test Execution Logging & Reporting:** Collecting test run telemetry or metrics in one central place without having to pass the reporter object through 50 function arguments.

---

## 8. Key Takeaways & Rules of Thumb
* Use `static` methods and properties because they belong to the **class itself**, not to an instantiated object.
* Always check for existence (`if (!ClassName.instance)`) before initializing.
* A Singleton should only be used when **strictly one instance** makes architectural sense. If multiple instances with different configurations are needed, prefer the **Factory Pattern** or **Dependency Injection**.
