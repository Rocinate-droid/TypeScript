function add(a: number, b: number):number {
    return a + b;
}
// TypeScript Function Parameters and Return Types:
//
// 1. Parameter Types (`a: number, b: number`):
//    By annotating parameters, TypeScript ensures that only numbers can be passed 
//    when calling this function. Any other type will trigger a compilation error.
//
// 2. Return Type Annotation (`):number`):
//    The `:number` after the parameter list explicitly states that the function 
//    must return a value of type `number`. 
//
// 3. Type Inference vs. Explicit Annotation:
//    TypeScript can often infer the return type automatically based on the `return` statement.
//    However, writing it explicitly is recommended because:
//    - It acts as self-documentation for the code.
//    - It prevents accidental return of wrong types if the function body is modified.
//    - It makes code completion (IntelliSense) faster and clearer.

function log(message: string) : void {
    console.log(message);
}
// The `void` Return Type:
//
// 1. Definition of `void`:
//    In TypeScript, `void` indicates that a function does not return any value.
//    It is typically used for functions that are called for their side-effects 
//    (such as logging, writing to a file, or modifying global state) rather than 
//    producing a result.
//
// 2. Difference between `void` and `undefined` in TypeScript:
//    - `void` is a type stating that the return value should be ignored. You do 
//      not need an explicit `return` statement.
//    - If you annotate a function with a return type of `: undefined`, TypeScript 
//      will expect you to have an explicit `return;` or `return undefined;` statement.
//
// 3. JavaScript Runtime Behavior:
//    At runtime, a JavaScript function that does not return anything returns `undefined` 
//    by default. TypeScript handles this representation at compile time using `void`.

function logAndThrow(errorMessage: string): never {
    console.log('errorMessage');
    throw new Error(errorMessage);
}
// The `never` Return Type:
//
// 1. Definition of `never`:
//    In TypeScript, the `never` type represents values that will never occur. 
//    When used as a function return type, it indicates that the function will never 
//    successfully finish its execution to return control back to the caller.
//
// 2. Typical Use Cases:
//    - Functions that always throw an exception/error (e.g., throwing a custom error).
//    - Functions with an infinite loop (e.g., event loop listeners `while(true) {}`).
//
// 3. Difference between `void` and `never`:
//    - `void` means the function completes successfully but returns nothing (returns `undefined` at runtime).
//    - `never` means the function does not even complete; it never returns anything because the control flow 
//      is terminated or blocked indefinitely.

function performJob(cb: (m: string)=> void) {
    cb('hello');
}

// Callback Function Types:
//
// 1. Function Type Annotation `cb: (m: string) => void`:
//    You can define the type of a function parameter that expects another function (a callback).
//    Here, the parameter `cb` must be a function that:
//    - Takes one argument (named `m` here, but can be named anything in the actual callback) of type `string`.
//    - Returns `void` (any returned value is ignored).
//
// 2. Strict Type Checking:
//    TypeScript ensures that:
//    - The callback you pass when calling `performJob` is compatible with this signature.
//    - Inside `performJob`, you only call `cb` with a `string` (like `'hello'`). Passing a `number` to `cb` 
//      inside this function would trigger a compiler error.

type User = {
    name: string;
    age: number;
    greet: () => string;
}

let user: User ={
    name: 'Max',
    age: 39,
    greet: () => {
        console.log('Hello there!');
        return 'Hello there!';
    }
}
// Objects and Methods in TypeScript:
//
// 1. Type Enforcement on Object Literals:
//    By annotating the variable `user` with the type `User` (`let user: User = ...`), 
//    TypeScript strictly checks that:
//    - All required properties (`name`, `age`, and `greet`) are present.
//    - No extra, undeclared properties are present (known as Excess Property Checks).
//    - The values of each property conform to their specified type.
//
// 2. Defining Functions as Object Properties:
//    Here, `greet` is declared using an arrow function. Since `greet` is defined 
//    in the `User` type as returning a `string` (`() => string`), TypeScript enforces 
//    that this function must include a `return` statement returning a string value.
//
// 3. Alternative Shorthand Syntax:
//    Instead of an arrow function (`greet: () => { ... }`), you can write this 
//    using method shorthand:
//    ```typescript
//    greet() {
//        console.log('Hello there!');
//        return 'Hello there!';
//    }
//    ```

let a: undefined | string;

a = 'Hi';

a = undefined
// Union Types with `undefined`:
//
// 1. Combining Types using Union (`|`):
//    By defining `undefined | string`, we allow the variable `a` to hold either 
//    the primitive type `string` or the special value `undefined`.
//
// 2. Strict Null Checks (`strictNullChecks`):
//    - Modern TypeScript projects enable `strict` or `strictNullChecks` by default.
//    - Under this setting, `undefined` and `null` are not assignable to other types 
//      (like `string` or `number`) unless explicitly added to a union type.
//    - If `strictNullChecks` were turned off, a variable of type `string` could accept 
//      `undefined` without any error, which can lead to runtime bugs.
//
// 3. Common Use Cases:
//    This pattern is frequently used for optional properties, optional function 
//    arguments, or database query results where a record/value might not exist yet.