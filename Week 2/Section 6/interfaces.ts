// ==========================================================
// 1. Interface Definition in TypeScript
// ==========================================================

// An `interface` defines a contract / structure for objects.
// It specifies property types and method signatures that matching objects must fulfill.
// Note: Interfaces are pure compile-time constructs — they generate zero JavaScript code at runtime.
interface Authenticable {
    email: string;
    password: string;

    login(): void;
    logout(): void;
}

// ==========================================================
// 2. Using Interfaces as Object Types
// ==========================================================

// Variable `user` is typed to must conform to the `Authenticable` contract
let user: Authenticable;

user = {
    email: 'test@example.com',
    password: 'abc1',
    login() {
        // e.g., connect to backend/DB, verify credentials, create session
        console.log(`Logging in user: ${this.email}`);
    },
    logout() {
        // e.g., clear authentication tokens or session data
        console.log('User logged out successfully.');
    }
};

user.login();
user.logout();

// ==========================================================
// 3. Interface vs. Type Alias (`interface` vs `type`)
// ==========================================================

// You can define object shapes using both `interface` and `type`:
//
// 1. Declaration Merging (Interface-exclusive):
//    If you declare an interface multiple times with the same name, TypeScript merges them:
//
//    interface Authenticable {
//        role: string; // Automatically merged into the existing Authenticable interface!
//    }
//
//    Type aliases CANNOT do this (re-declaring a `type` results in a duplicate identifier error).
//
// 2. Extension Syntax:
//    - Interfaces use `extends`: `interface Admin extends Authenticable { permissions: string[]; }`
//    - Types use intersection `&`: `type Admin = Authenticable & { permissions: string[]; }`
//
// 3. Capabilities:
//    - Interfaces are strictly used to define object and class shapes.
//    - Types can also define unions (`type Status = 'success' | 'error'`), primitives, and tuples.

// ==========================================================
// 4. Implementing Interfaces in Classes (`implements`)
// ==========================================================

// The `implements` keyword forces a class to strictly adhere to an interface contract.
// TypeScript will throw a compile error if any property or method is missing.
// Note: A class can implement MULTIPLE interfaces (e.g., `implements Authenticable, Loggable`),
// whereas `extends` only allows inheriting from a single parent class.
class AuthenticableUser implements Authenticable {
    constructor(public email: string, public password: string) {}

    login(): void {
        console.log(`AuthenticableUser logged in: ${this.email}`);
    }

    logout(): void {
        console.log(`AuthenticableUser logged out: ${this.email}`);
    }
}

// ==========================================================
// 5. Using Interfaces as Function Parameters (Polymorphism)
// ==========================================================

// Typing a parameter with an interface ensures the function can accept ANY object or class instance
// that satisfies the `Authenticable` shape.
// This decouples the function from any specific class implementation.
function authenticate(user: Authenticable): void {
    // Guaranteed to be safe because `Authenticable` requires `login()`
    user.login();
}

// Both work because both satisfy `Authenticable`:
const userInstance = new AuthenticableUser('max@test.com', 'secret123');
authenticate(userInstance); // Passing class instance
authenticate(user);         // Passing plain object defined earlier

// ==========================================================
// 6. Interface Inheritance (`extends`)
// ==========================================================

// Interfaces can inherit from other interfaces using `extends`.
// `AuthenticableAdmin` now contains ALL fields from `Authenticable` (email, password, login, logout)
// PLUS the additional `role` field.
interface AuthenticableAdmin extends Authenticable {
    role: 'admin' | 'superadmin'; // Specific literal union type
}

// Example usage of the extended interface
const adminUser: AuthenticableAdmin = {
    email: 'admin@system.com',
    password: 'root',
    role: 'superadmin',
    login() {
        console.log(`Admin ${this.email} logged in with role: ${this.role}`);
    },
    logout() {
        console.log('Admin logged out.');
    }
};

authenticate(adminUser); // Valid! AuthenticableAdmin satisfies Authenticable


