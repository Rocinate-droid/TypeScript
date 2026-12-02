/**
 * ============================================================================
 *                    TYPESCRIPT COMPREHENSIVE REVISION NOTES
 * ============================================================================
 * A complete reference guide covering all core TypeScript concepts, syntax,
 * type rules, best practices, runtime compilation behavior, and advanced tips.
 * ============================================================================
 */

// ============================================================================
// 1. BASIC TYPES & TYPE INFERENCE
// ============================================================================
/**
 * PRIMITIVE TYPES:
 * TypeScript provides static typing on top of JavaScript primitives:
 * `string`, `number`, `boolean`, `null`, `undefined`, `symbol`, `bigint`.
 *
 * EXPLICIT ANNOTATION vs. TYPE INFERENCE:
 * - Explicit Annotation: Manually specifying `: type` when declaring variables.
 * - Type Inference: TypeScript automatically infers the type based on the 
 *   initial value assigned to the variable.
 */

// Explicit Type Annotations
let username: string = 'Max';
let isStudent: boolean = true;
let score: number = 95.5;

// Type Inference (TypeScript infers `age` as number, `course` as string)
let age = 18;          // Type inferred as number
let course = 'TS';    // Type inferred as string

// Default Parameter Values (infers parameter `b` as number)
function addNumbers(a: number, b = 10): number {
    return a + b;
}


// ============================================================================
// 2. ARRAYS, GENERIC ARRAYS & TUPLES
// ============================================================================
/**
 * ARRAYS:
 * - Syntax 1: `type[]` (e.g., `string[]`, `number[]`)
 * - Syntax 2 (Generic Array): `Array<type>` (e.g., `Array<string | number>`)
 * - Union Arrays: `(type1 | type2)[]` allows an array containing mixed types.
 *
 * TUPLES:
 * - Fixed-length, ordered array where each element position has a specific type.
 * - Format: `[type1, type2, ...]`
 */

// Array Syntax Examples
let hobbies: string[] = ['Sports', 'Cooking'];
let mixedArray: (string | number)[] = [1, 'Max', 30, 'Anna'];
let genericArray: Array<string | number> = ['Alice', 42];

// Tuple Example (exactly 2 numbers in specified order, e.g., [x, y])
let coordinates: [number, number] = [10, -5];
let userRoleTuple: [number, string] = [1, 'Admin'];


// ============================================================================
// 3. OBJECT TYPES & RECORD TYPES
// ============================================================================
/**
 * OBJECT TYPE ANNOTATIONS:
 * - Define the shape of an object inline using `{ propertyName: type }`.
 * - Excess property checks: Object literals must match declared properties exactly.
 *
 * OPTIONAL (?) AND READONLY PROPERTIES:
 * - Optional Property (`prop?: type`): Can be omitted or `undefined`.
 * - Readonly Property (`readonly prop: type`): Cannot be reassigned after creation.
 *
 * THE `{}` (EMPTY OBJECT) TYPE:
 * - Note: `{}` does NOT mean an empty object! It represents "any value except null or undefined".
 *
 * RECORD<K, V> TYPE:
 * - A built-in generic utility type for objects where key types (K) and value types (V) are dynamic.
 * - Format: `Record<KeyType, ValueType>`
 */

// Inline Object Type Definition with Optional & Readonly properties
let userProfile: {
    readonly id: number;           // Cannot be mutated after initialization
    name: string;
    age: number | string;
    email?: string;                // Optional property
    hobbies: string[];
    role: [number, string];
} = {
    id: 1001,
    name: 'Anna',
    age: 24,
    hobbies: ['Sports', 'Cooking'],
    role: [2, 'Author']
};

// Record Type (String keys mapping to String or Number values)
let dataDictionary: Record<string, string | number> = {
    entry1: 100,
    entry2: 'Valid String Value'
};

// The `{}` type note
let nonNullableVal: {} = 'some text'; // Valid! Any non-null/undefined primitive matches `{}`.


// ============================================================================
// 4. ENUMS, LITERAL TYPES & TYPE ALIASES
// ============================================================================
/**
 * ENUMS (`enum`):
 * - A TypeScript feature to define a set of named constants.
 * - Numeric enums are zero-indexed by default (0, 1, 2...).
 * - Enums create actual runtime JavaScript objects when compiled.
 *
 * STRING LITERAL TYPES & UNIONS:
 * - Restricts values to an exact set of specified strings.
 * - Syntactically cleaner, light-weight alternative to enums.
 *
 * TYPE ALIASES (`type AliasName = ...`):
 * - Custom names for types (unions, object shapes, literals).
 * - Purely compile-time annotations (completely stripped in compiled JS code).
 */

// Enum Example
enum Role {
    ADMIN,    // 0
    EDITOR,   // 1
    VIEWER    // 2
}
let currentRole: Role = Role.ADMIN; // Value is 0

// Type Alias with Union String Literals
type UserRole = 'admin' | 'editor' | 'guest';
let roleAssignment: UserRole = 'editor'; // Only 'admin', 'editor', or 'guest' allowed

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
let currentDirection: Direction = 'UP';


// ============================================================================
// 5. UNION TYPES, `any` & THE SAFE `unknown` TYPE
// ============================================================================
/**
 * UNION TYPES (`A | B`):
 * - Allows a variable/parameter to accept one of multiple specified types.
 *
 * THE `any` TYPE (Unsafe):
 * - Disables TypeScript's type checking. Avoid `any` in production code!
 *
 * THE `unknown` TYPE (Safe Alternative to `any`):
 * - Accepts any type of value, BUT forces you to perform type checking (narrowing)
 *   before performing operations on it.
 */

// Union Types
let userId: string | number;
userId = 101;       // Valid
userId = 'usr_101'; // Valid

// `any` Type (Avoid in production code!)
let flexibleVar: any = 42;
flexibleVar = 'Hello World'; // Allowed, but disables type safety

// `unknown` Type (Type Safe!)
let userInput: unknown = 'Hello TypeScript';

// userInput.toUpperCase(); // ❌ Compile Error! TS doesn't know if it's a string yet.

if (typeof userInput === 'string') {
    console.log(userInput.toUpperCase()); // ✅ Allowed after type narrowing check!
}


// ============================================================================
// 6. FUNCTIONS: PARAMETERS, RETURN TYPES, `void` & `never`
// ============================================================================
/**
 * FUNCTION ANNOTATIONS:
 * - `(param1: Type, param2: Type): ReturnType`
 *
 * THE `void` RETURN TYPE:
 * - Means the function completes successfully but returns NO value (returns `undefined` at runtime).
 *
 * THE `never` RETURN TYPE:
 * - Represents values that NEVER occur.
 * - Used when a function NEVER finishes execution (e.g., throws an error or infinite loop).
 *
 * CALLBACK FUNCTION TYPES:
 * - Define parameter function signature: `cb: (arg: Type) => ReturnType`
 */

// Function with Explicit Return Type
function multiply(num1: number, num2: number): number {
    return num1 * num2;
}

// Void Return Type (Side-effect function)
function logMessage(message: string): void {
    console.log(message);
}

// Never Return Type (Function never completes normally)
function throwAppError(errMsg: string): never {
    throw new Error(errMsg);
}

// Callback Function Type
function executeAction(action: string, callback: (val: string) => void): void {
    callback(action);
}

executeAction('SaveData', (result) => {
    console.log(`Action executed: ${result}`);
});


// ============================================================================
// 7. OBJECTS WITH METHODS & TYPE ALIASES
// ============================================================================
/**
 * METHOD SIGNATURES IN OBJECT TYPES:
 * - Arrow style: `methodName: (arg: Type) => ReturnType`
 * - Shorthand method style: `methodName(arg: Type): ReturnType`
 */

type MathTool = {
    name: string;
    add: (num1: number, num2: number) => number; // Method signature
};

let calculator: MathTool = {
    name: 'Addition Tool',
    add(num1, num2) {
        return num1 + num2;
    }
};


// ============================================================================
// 8. INTERFACES vs. TYPE ALIASES
// ============================================================================
/**
 * INTERFACES (`interface Name { ... }`):
 * - Used specifically to define object shapes and contracts.
 * - Can be extended using `extends`.
 * - Declaration Merging: Multiple interface declarations with the same name auto-merge.
 *
 * TYPE ALIASES (`type Name = ...`):
 * - Can represent primitives, unions, tuples, functions, AND object shapes.
 * - Combined using Intersections (`&`).
 *
 * RULE OF THUMB:
 * - Use `interface` for object structures & OOP public contracts.
 * - Use `type` for Unions, Primitives, Tuples, & Function signatures.
 */

// Interface Example & Extension
interface Animal {
    name: string;
}

interface Dog extends Animal {
    breed: string;
}

let myDog: Dog = {
    name: 'Buddy',
    breed: 'Golden Retriever'
};

// Type Intersection Example (`&` operator)
type Person = { name: string };
type Employee = Person & { employeeId: number };

let emp: Employee = {
    name: 'Sarah',
    employeeId: 5042
};


// ============================================================================
// 9. TYPE NARROWING & TYPE GUARDS
// ============================================================================
/**
 * TYPE NARROWING:
 * TypeScript dynamically refines a broad type (like a Union) into a more specific
 * type using runtime checks.
 *
 * COMMON TYPE GUARDS:
 * 1. `typeof`: For primitives (`string`, `number`, `boolean`, `symbol`, `function`).
 * 2. Truthiness checks: `if (val)` checks for `null` / `undefined`.
 * 3. Discriminated Unions: Using a common literal property (e.g. `kind` or `type`)
 *    to distinguish between shapes.
 */

// 1. typeof Type Guard
function printLength(val: string | number): void {
    if (typeof val === 'string') {
        console.log(val.length); // TS knows `val` is a string here!
    } else {
        console.log(val.toFixed(2)); // TS knows `val` is a number here!
    }
}

// 2. Discriminated Union (Tagged Union) - HIGHLY RECOMMENDED PATTERN!
type Circle = { kind: 'circle'; radius: number };
type Square = { kind: 'square'; sideLength: number };
type Shape = Circle | Square;

function calculateArea(shape: Shape): number {
    switch (shape.kind) {
        case 'circle':
            return Math.PI * shape.radius ** 2; // TS narrows to Circle
        case 'square':
            return shape.sideLength ** 2;       // TS narrows to Square
    }
}


// ============================================================================
// 10. GENERICS BASICS (`<T>`)
// ============================================================================
/**
 * GENERICS:
 * - Allow you to write reusable components/functions that work with dynamic types
 *   while retaining full type safety (unlike `any`).
 * - `<T>` acts as a placeholder for a type that is passed when calling the function.
 */

// Generic Function Example
function wrapInArray<T>(item: T): T[] {
    return [item];
}

let numberArray = wrapInArray<number>(42);      // Returns number[]
let stringArray = wrapInArray('Hello');          // TS automatically infers T as string!


// ============================================================================
// 11. HELPFUL BUILT-IN UTILITY TYPES
// ============================================================================
/**
 * TypeScript provides several global helper types to transform object types easily:
 *
 * 1. `Partial<T>`   : Makes all properties in `T` optional.
 * 2. `Required<T>`  : Makes all properties in `T` required.
 * 3. `Readonly<T>`  : Makes all properties in `T` read-only.
 * 4. `Pick<T, K>`   : Constructs a type by picking keys `K` from `T`.
 * 5. `Omit<T, K>`   : Constructs a type by removing keys `K` from `T`.
 */

type Task = {
    id: number;
    title: string;
    description: string;
    completed: boolean;
};

// Examples:
type OptionalTask = Partial<Task>;       // All fields become optional
type ReadonlyTask = Readonly<Task>;      // All fields become read-only
type TaskPreview  = Pick<Task, 'id' | 'title'>; // Only id and title
type TaskWithoutStatus = Omit<Task, 'completed'>; // Everything except completed


// ============================================================================
// 12. TYPE ASSERTIONS (`as` Keyword & `as const`)
// ============================================================================
/**
 * TYPE ASSERTION (`as Type`):
 * - Tells TypeScript: "Trust me, I know the exact type of this variable better than you."
 * - Note: Does NOT perform runtime conversion/casting! It only affects compile time.
 *
 * CONST ASSERTIONS (`as const`):
 * - Makes objects/arrays read-only and locks string values to literal types.
 */

// `as` Type Assertion Example
let rawData: unknown = 'TypeScript Rocks';
let strLength: number = (rawData as string).length;

// `as const` Assertion Example
const HTTP_METHODS = ['GET', 'POST', 'PUT', 'DELETE'] as const;
// `HTTP_METHODS` is now typed as readonly ['GET', 'POST', 'PUT', 'DELETE']


// ============================================================================
// 13. QUICK SUMMARY COMPARISON TABLE
// ============================================================================
/**
 * ┌──────────────┬────────────────────────────────────────────────────────────┐
 * │ Type Keyword │ Usage / Description                                        │
 * ├──────────────┼────────────────────────────────────────────────────────────┤
 * │ void         │ Function returns nothing (returns undefined at runtime)    │
 * │ never        │ Function never finishes (always throws error or loops)     │
 * │ any          │ Disables type safety completely (AVOID!)                   │
 * │ unknown      │ Safe alternative to any (requires type check before use)   │
 * │ type         │ Alias for primitives, unions, tuples, functions, objects   │
 * │ interface    │ Contract for object shapes & class blueprints (extendable) │
 * │ Record<K, V> │ Dictionary object with dynamic key K and value V types     │
 * └──────────────┴────────────────────────────────────────────────────────────┘
 */

// Export empty object to isolate file module scope
export {};
