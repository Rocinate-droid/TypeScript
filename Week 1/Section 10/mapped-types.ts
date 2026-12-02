type Operations = {
    add: (a: number, b: number) => number;
    substract: (a: number, b: number) => number;
}

// ============================================================================
// 1. Mapped Types: Results<T>
// ============================================================================
// A Mapped Type is like a '.map()' loop for types. It iterates over all keys
// of a given type 'T' (using 'in keyof T') and transforms their value types.
//
// Here, whatever properties T has, Results<T> will keep the exact same keys
// but change all of their values to the 'number' type.
type Results<T> = { 
   [Key in keyof T]: number
}

let mathOperations: Operations = {
    add(a: number, b: number){
        return a + b;
    },
    substract(a: number, b: number){
        return a - b;
    }
}

// Because of Results<Operations>, 'results' MUST have the keys 'add' and 'substract',
// and their values must be numbers (the output of the function calls).
let results: Results<Operations> = {
    add: mathOperations.add(1, 2),
    substract: mathOperations.substract(1, 2)
}


// ============================================================================
// REAL-WORLD USE CASES: Why is this helpful?
// ============================================================================
//
// 1. Synchronized Derived Types (e.g., Form Handling):
//    Suppose you have a User Form input shape. Instead of manually writing 
//    interfaces for validation errors and touched status (which easily get out of sync):
//
//    type UserForm = { username: string; email: string; age: number; };
//
//    // Auto-creates username, email, and age keys but with boolean values:
//    type FormTouched = { [K in keyof UserForm]: boolean };
//
//    // Auto-creates username, email, and age keys but with string values for error messages:
//    type FormErrors = { [K in keyof UserForm]: string };
//
// 2. Modifying Property Modifiers (Optionality and Readonly):
//    Mapped Types allow adding/removing modifiers like 'readonly' or '?' (optional):
//
//    type MakeOptional<T> = { [K in keyof T]?: T[K] }; // (This is how Partial<T> works under the hood!)
//    type MakeReadonly<T> = { readonly [K in keyof T]: T[K] }; // (How Readonly<T> works!)
