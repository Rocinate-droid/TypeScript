// 1. OPTIONAL FUNCTION PARAMETERS (`param?: type`):
// The `?` makes `msg` optional. TypeScript treats `msg?: string` as `msg: string | undefined`.
// This allows calling the function without passing any arguments.
function generateError(msg?: string) {
    throw new Error(msg);
}

// Valid call: no argument passed, `msg` defaults to `undefined`
generateError();

// 2. OBJECT TYPES AND OPTIONAL PROPERTIES:
// Currently, all properties in `User` are required (name, age, email).
// To make a property optional (e.g. email), add `?` like `email?: string`.
type User = {
    name: string;
    age: number;
    email: string;  // Can be made optional with `email?: string`
};

let input = '';
const didProvideInput = input || false;

// here didProvideInput type is boolean which is correct as input is string and '' is falsy value, false is also falsy value
// but if input was "hello" then didProvideInput type would be string which is correct as "hello" is truthy value
// ?? is called as nullish coalescing operator.
// if first value is null or undefined, it will return second value
const didProvideInputSafe = input ?? false;