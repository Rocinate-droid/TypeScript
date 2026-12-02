/**
 * TypeScript Advanced Types & Concepts Demonstration
 */

// ==========================================
// 1. INDEX SIGNATURES (Index Types)
// ==========================================
// An index signature allows us to define the types for properties that are not known beforehand.
// Syntax: [keyName: KeyType]: ValueType
// Note: The KeyType must be either 'string', 'number', 'symbol', or a template literal.
type DataStore = {
    [prop: string]: number | boolean; // Any string key can map to a number or a boolean
};

let store: DataStore = {};

// Valid: 'id' is a string key, and 5 is a number
store.id = 5;

// Valid: 'isOpen' is a string key, and false is a boolean
store.isOpen = false;

// Invalid: 'name' is a string key, but 'Max' is a string value (not number | boolean)
// store.name = 'Max'; 


// ==========================================
// 2. CONST ASSERTIONS (as const)
// ==========================================
// The 'as const' suffix is a const assertion. It tells TypeScript that:
// 1. The array/object is completely read-only (readonly).
// 2. Array elements are treated as literal types (e.g., 'admin') rather than widened types (e.g., string).
let roles = ['admin', 'guest', 'editor'] as const;

// Invalid: Since the array is readonly, we cannot modify it (e.g., push, pop, shift, splice, etc.)
// roles.push('max');

// The type of 'firstRole' is inferred as the literal type 'admin', not 'string'.
const firstRole = roles[0];


// ==========================================
// 3. RECORD TYPE & THE 'satisfies' OPERATOR
// ==========================================
// - Record<K, T>: A utility type to construct an object type with keys K of type T.
// - satisfies: Validates that an expression matches a type, without widening the type.
// 
// IMPORTANT DISTINCTION:
// Here, we have BOTH a type annotation ": Record<string, number>" AND a "satisfies" check.
// Because of the explicit type annotation, the compiler widens 'dataEntries' to allow any string key.
const dataEntries: Record<string, number> = {
    entry1: 0.51,
    entry2: -1.23
} satisfies Record<string, number>;

// Since 'dataEntries' is explicitly typed as Record<string, number>, accessing any string key
// (like 'entry3') is allowed by the compiler and returns 'number', even if it doesn't exist at runtime.
dataEntries.entry3; 

// TIP for learning: 
// If we omitted the explicit type annotation ': Record<string, number>' and only wrote:
//   const data = { entry1: 0.51, entry2: -1.23 } satisfies Record<string, number>;
// TypeScript would still ensure that keys are strings and values are numbers, but it would retain
// the specific knowledge of which keys actually exist. Therefore:
//   data.entry1; // Allowed (returns number)
//   data.entry3; // Error: Property 'entry3' does not exist on type '{ entry1: number; entry2: number; }'
