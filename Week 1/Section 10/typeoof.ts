// 1. JavaScript Runtime 'typeof' vs. TypeScript Type-Level 'typeof'
const userName = 'Max';

// JavaScript Runtime: The typeof operator here is evaluated at runtime by the JS engine.
// It returns the string representation of the primitive type (e.g., 'string', 'number', 'boolean').
console.log(typeof userName);  // output: "string"

// TypeScript Type-Level: The typeof operator here is used in a type context to query 
// the type of a value. Because 'userName' is a const, its type is the literal type "Max".
type UserName = typeof userName; // Type is: "Max" (not string)

// 2. Extracting Object Types using 'typeof'
const settings = {
    difficulty: 'easy',
    minLevel: 1,
    layout: 'default'
};

// TypeScript infers the shape of the object 'settings' and creates a type representation.
// Under the hood, TypeScript infers:
// type Setting = {
//     difficulty: string;
//     minLevel: number;
//     layout: string;
// }
type Setting = typeof settings;

// 3. Inline parameter type annotation using 'typeof'
// Instead of manually declaring an interface, we can extract and use the shape 
// of 'settings' directly to type check the parameter 's'.
function loadData(s: typeof settings) {
    // Inside this function, 's' is guaranteed to have the same properties as 'settings'
}
// 4. Extracting Function Types using 'typeof'
// The typeof operator is also extremely useful for quickly extracting the type signature 
// of a function directly from its implementation.
//
// Scenario:
// We have two math utility functions, 'sum' and 'subtract'.
// We want to create a handler function 'performMathAction' that accepts either of these as a callback.

function sum(a: number, b: number) {
  return a + b;
}

function subtract(a: number, b: number) {
  return a - b;
}

// Instead of manually writing a redundant type signature like:
// type MathFn = (a: number, b: number) => number;
//
// We can dynamically derive the function types using 'typeof':
type SumFn = typeof sum;
type SubtractFn = typeof subtract;

// 'performMathAction' accepts a callback parameter 'cb' that must match either 'SumFn' or 'SubtractFn'.
function performMathAction(cb: SumFn | SubtractFn) {
  const val = cb(10, 5);
  console.log("Calculated Value:", val);
}
