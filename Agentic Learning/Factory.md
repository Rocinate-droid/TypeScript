# Design Patterns: The Factory Pattern

## 1. What is the Factory Pattern?
The **Factory Pattern** is a creational design pattern that provides a centralized interface or method for creating objects without specifying the exact concrete class that will be instantiated. 

Instead of callers using `new ConcreteClass()` directly, they delegate object creation to a **Factory**.

---

## 2. Real-World Analogy: The Restaurant Head Chef / Vending Machine
* **Without a Factory:** You walk into a kitchen, find raw ingredients, turn on the stove, and cook the steak yourself. You need to know the entire recipe and inner workings of the kitchen.
* **With a Factory:** You simply tell the Head Chef: *"Medium-rare steak, please."* The kitchen handles preparation, ingredient selection, and cooking, then hands you the finished dish.
* **Key benefit:** If the restaurant changes its cooking technique or supplier, your order process stays completely identical.

---

## 3. The Problem It Solves: Tight Coupling vs. Loose Coupling

### The Problem (Tight Coupling):
```typescript
// Every test file or service creates instances directly:
const client = new OpenAIClient("sk-123", "gpt-4", 3000);
```
* If the constructor changes or requires new parameters, **every single file** that called `new OpenAIClient()` breaks.
* Swapping to a mock client for unit testing requires editing test files everywhere.

### The Solution (Loose Coupling with a Factory):
```typescript
// The caller only specifies WHAT it wants, not HOW to build it:
const client = AIFactory.createClient("openai");
```
* Callers interact only with an **Interface** contract.
* All instantiation logic, default configurations, and API keys are encapsulated inside one place.

---

## 4. Under the Hood Diagram

```
                 ┌────────────────────────────────┐
                 │             Caller             │
                 └───────────────┬────────────────┘
                                 │
                   AIFactory.createClient("type")
                                 │
                                 ▼
                 ┌────────────────────────────────┐
                 │       Factory Decision         │
                 │   switch / if (type === ...)   │
                 └───────┬───────────────┬────────┘
                         │               │
               "openai"  │               │  "claude"
                         ▼               ▼
           ┌───────────────────┐   ┌───────────────────┐
           │ new OpenAIClient()│   │ new ClaudeClient()│
           └─────────┬─────────┘   └─────────┬─────────┘
                     │                       │
                     └───────────┬───────────┘
                                 │
                                 ▼
                 ┌────────────────────────────────┐
                 │     Returns: AIClient (Type)   │
                 └────────────────────────────────┘
```

---

## 5. TypeScript Reference Implementation

```typescript
// 1. THE CONTRACT (Product Interface)
// All concrete products returned by the factory must implement this.
export interface NotificationService {
  send(recipient: string, message: string): void;
}

// 2. CONCRETE PRODUCTS
class EmailNotification implements NotificationService {
  send(recipient: string, message: string): void {
    console.log(`📧 Sending Email to ${recipient}: "${message}"`);
  }
}

class SMSNotification implements NotificationService {
  send(recipient: string, message: string): void {
    console.log(`📱 Sending SMS to ${recipient}: "${message}"`);
  }
}

class PushNotification implements NotificationService {
  send(recipient: string, message: string): void {
    console.log(`🔔 Sending Push Notification to ${recipient}: "${message}"`);
  }
}

// 3. THE FACTORY
export class NotificationFactory {
  // Static factory method taking a discriminator/type parameter
  public static create(channel: "email" | "sms" | "push"): NotificationService {
    switch (channel) {
      case "email":
        return new EmailNotification();
      case "sms":
        return new SMSNotification();
      case "push":
        return new PushNotification();
      default:
        // Ensures compile-time exhaustiveness or runtime safety
        throw new Error(`Unsupported notification channel: ${channel}`);
    }
  }
}

// 4. USAGE (Clean & Decoupled)
const notifier = NotificationFactory.create("email");
notifier.send("user@test.com", "Your order has shipped!");
```

---

## 6. The Open/Closed Principle (SOLID)
* **Open for Extension:** Adding a new provider (e.g., `SlackNotification`) requires creating the new class and adding a single line to the Factory.
* **Closed for Modification:** Existing test files, services, or business logic calling the factory do **not** need to change a single line of code.

---

## 7. Factory Pattern in Backend & AI-SDET Architecture

| Use Case | How Factory Helps |
| :--- | :--- |
| **Multi-Provider AI Testing** | Switch dynamically between OpenAI, Claude, Gemini, or Mock clients using test configuration flags or environment variables. |
| **Dynamic Test Data Generation** | Generate different test user personas (`UserFactory.create("admin")`, `UserFactory.create("guest")`) with valid seed data. |
| **Cross-Environment Drivers** | Instantiate appropriate HTTP / RPC clients depending on whether the test runs against `local`, `staging`, or `production`. |
| **Fast Offline Unit Tests** | Inject mock clients that return instant fake responses without making actual billable network requests. |

---

## 8. Comparison: Singleton vs. Factory

| Feature | Singleton Pattern | Factory Pattern |
| :--- | :--- | :--- |
| **Intent** | Ensure **one** instance and global access | Encapsulate and delegate object creation |
| **Instance Count** | Always exactly **1** | As many as requested (**0, 1, or 100+**) |
| **Method Name** | Usually `getInstance()` | Usually `create()`, `createClient()`, `build()` |
| **Return Value** | Same existing instance every time | Typically a **new** instance per call |
| **Use When** | Managing a shared pool (DB connection, Logger, State) | Creating varied objects that share an Interface |

---

## 9. Key Takeaways & Rules of Thumb
* Return the **Interface**, not the concrete class, from the factory method (`): AIClient`).
* Use TypeScript **Union Types** (e.g. `"email" | "sms" | "push"`) for the input parameter to get instant IDE autocomplete and compile-time type safety.
* If a class requires complex setup (reading configs, setting headers, instantiating dependencies), put that setup inside the Factory rather than littering it across callers.
