/**
 * Function Overloading in TypeScript
 * 
 * TypeScript allows you to define multiple function signatures (overload signatures)
 * for a single function implementation. This provides type safety for functions
 * that can take different types of arguments and return different types of results.
 * 
 * Rules of Function Overloading:
 * 1. Declare one or more "overload signatures" (without function bodies).
 * 2. Write the "implementation signature" immediately after.
 * 3. The implementation signature must be compatible with all overload signatures.
 * 4. Only the overload signatures are callable; the implementation signature itself 
 *    is not directly visible to callers.
 */

// Overload Signature 1: When input is a string, return type is a string
function getLength(val: string): string;

// Overload Signature 2: When input is an array, return type is a number
// (Without this signature, calling getLength with an array causes a compilation error)
function getLength(val: any[]): number;

// Implementation Signature:
// - Must accept a union of all possible input types (string | any[])
// - Must return a union/compatible type of all possible return types (string | number)
function getLength(value: string | any[]): string | number {
    if (typeof value === 'string') {
        // split(' ') counts the number of space-separated words
        const numberofWords = value.split(' ').length;
        return `${numberofWords} words`;
    }
    // value is narrowed to any[] here, returning the length of the array
    return value.length;
}

// Case 1: passing string matches Overload Signature 1 -> returns string
const numofWords = getLength("Hello my name is Vipul ");
console.log(numofWords); // Output: "6 words"

// Case 2: passing array matches Overload Signature 2 -> returns number
const numOfCharacters = getLength(["a", "b", "c", "d"]);
console.log(numOfCharacters); // Output: 4



