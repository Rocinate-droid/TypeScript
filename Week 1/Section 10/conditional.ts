type StringArray = string[];

// 1. Basic Generic Extraction (with array constraint)
// This type requires the input T to be an array (extends any[]).
type ExampleType<T extends any[]> = T[number];
type Result = ExampleType<StringArray>; // Inferred as: string

let text = 1;
// type Example2 = ExampleType<typeof text>; 
// ^ Error: "text" (number) is not assignable to type 'any[]'

// ============================================================================
// 2. Conditional Types: T extends U ? X : Y
// ============================================================================
// Unlike 'ExampleType' above which throws a compiler error for non-arrays, 
// a Conditional Type acts like a type-level if-else statement.
//
// "If T is an array (extends any[]), return the element type T[number], 
//  otherwise return 'never'."
type GetElementType<T> = T extends any[] ? T[number] : never;

type T1 = GetElementType<string[]>; // Inferred as: string
type T2 = GetElementType<number>;   // Inferred as: never (no error thrown, falls back gracefully)


// ============================================================================
// 3. The 'infer' Keyword (Declaring Type Variables on the Fly)
// ============================================================================
// Inside a conditional type, we can use the 'infer' keyword to declare a new
// type placeholder variable (e.g., 'infer U') that TypeScript will discover and 
// extract automatically if the condition is met.
//
// Example A: Unwrapping Promise Types (`ExpectResolved<T>`)
// "If T is a Promise, extract and return its inner type U, otherwise return T as-is."
type ExpectResolved<T> = T extends Promise<infer U> ? U : T;

type ApiPromise = Promise<{ id: string; status: string }>;
type TestPayload = ExpectResolved<ApiPromise>; // Inferred as: { id: string; status: string }
type NormalType = ExpectResolved<string>;      // Inferred as: string

// Example B: Extracting Function Parameter Types (Useful for Mock Assertions)
// "If T is a function, extract the type of its first argument 'A'."
type GetFirstArgument<T> = T extends (firstArg: infer A, ...args: any[]) => any ? A : never;

function sendEvent(payload: { eventName: string; timestamp: number }) {
    // Send event logic...
}

// In test framework assertions, you can extract the exact payload shape required:
type SendEventPayload = GetFirstArgument<typeof sendEvent>; 
// SendEventPayload is inferred as: { eventName: string; timestamp: number }


// ============================================================================
// REAL-WORLD QA & TESTING USE CASES: Why is this helpful?
// ============================================================================
//
// 1. Dynamic Payload Assertions:
//    Extracting sub-types of request arguments from application code so tests are 
//    always verifying the correct shape, even if developer interfaces shift.
//
// 2. Mock Return Type Extraction:
//    Suppose a dependency function returns a complex type. Instead of re-declaring 
//    that type in your mocks, use:
//    type MockResult<F> = F extends (...args: any[]) => Promise<infer R> ? R : never;



// ============================================================================
// 3. Type Guards & Narrowing (Runtime check with Compile-Time benefit)
// ============================================================================
// The function 'getFullName' accepts a generic object and performs runtime checks 
// to verify if it has the required properties. 
// We cast the generic 'T' to record types inside the guard to satisfy the compiler.
function getFullName<T extends object>(person: T) {
    const p = person as Record<string, any>;
    if ('firstName' in p && 
        'lastName' in p &&
        p.firstName &&
        p.lastName
    ) {
        return `${p.firstName} ${p.lastName}`;
    }
    return 'You did not provide a valid person object';
}