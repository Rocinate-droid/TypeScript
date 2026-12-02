// ==========================================
// TYPESCRIPT PRACTICE HOMEWORK
// ==========================================
// Use this file to practice all the concepts you've learned so far!

// ------------------------------------------
// 1. Basic Types & Type Inference (from basics.ts)
// ------------------------------------------
// TODO: Create a variable 'courseName' with an explicit string type and assign it a value.

let courseName: string = 'TypeScript Basics';

// TODO: Create a variable 'duration' that TypeScript infers as a number.

let duration = 21;

// TODO: Create a variable 'isCompleted' with an explicit boolean type.

let isCompleted: boolean;

// ------------------------------------------
// 2. Arrays and Tuples (from arrays-objects.ts)
// ------------------------------------------
// TODO: Create an array 'scores' that can only contain numbers.

let scores: (number)[];

scores = [1, 2, 3]

// TODO: Create a tuple 'coordinates' that contains exactly two numbers (x and y).

let coordinates: [number, number];

// TODO: Create an array 'mixedData' that can contain both strings and numbers.

let mixedData: (string | number)[];

// ------------------------------------------
// 3. Objects & Record Types (from arrays-objects.ts)
// ------------------------------------------
// TODO: Define an object type inline for a variable 'myProduct' with properties: name (string), price (number), and inStock (boolean). Assign it appropriate values.

let myProduct: {
    name: string,
    price: number,
    inStock: boolean
} = {
    name: 'alan',
    price: 32,
    inStock: true
}

// TODO: Create a variable 'translations' using the Record type where keys are strings (language codes) and values are strings (translated words).

let translation: Record<string, string>;


// ------------------------------------------
// 4. Enums, Literal Types, & Type Aliases (from choices.ts)
// ------------------------------------------
// TODO: Create an enum 'TaskStatus' with values: PENDING, IN_PROGRESS, COMPLETED.

enum TaskStatus {
    PENDING,
    IN_PROGRESS,
    COMPLETED
}

// TODO: Create a variable 'currentStatus' of type 'TaskStatus' and assign it a value.

let currentStatus: TaskStatus = TaskStatus.PENDING;

// TODO: Define a type alias 'Direction' which is a literal type that can only be 'UP', 'DOWN', 'LEFT', or 'RIGHT'.

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

// TODO: Create a variable 'move' of type 'Direction'.

let move: Direction = 'UP';

// ------------------------------------------
// 5. Union Types & Any Type (from flexible-types.ts)
// ------------------------------------------
// TODO: Create a variable 'userId' that can be either a string or a number (Union type).

let userId: string | number;

// TODO: Create a variable 'flexibleData' using the 'any' type and reassign it to different data types (e.g., number, then string).

let flexibleData: any;
flexibleData = 42;
flexibleData = 'Hello, world!';

// ------------------------------------------
// 6. Functions: Parameters, Return Types, Callbacks (from function.ts)
// ------------------------------------------
// TODO: Write a function 'multiply' that takes two numbers and returns a number explicitly.

function multiply(num1: number, num2: number): number {
    return (num1 * num2);
}

// TODO: Write a function 'logWarning' that takes a string message and returns 'void'.

function logWarning(message: string): void {

}

// TODO: Write a function 'crashApp' that takes an error message, throws an error, and returns the 'never' type.

function crashApp(errMsg: string): never {
    throw new Error(errMsg);
}

// TODO: Write a function 'executeAction' that takes a string value and a callback function. 
//       The callback should take a string as an argument and return 'void'.

function executeAction(value: string, cb: (value: string) => void) {


}

// ------------------------------------------
// 7. Objects with Methods (from function.ts)
// ------------------------------------------
// TODO: Define a type alias 'MathTool' for an object with a property 'name' (string) 
//       and a method 'add' that takes two numbers and returns a number.

type MathTool = {
    name: string,
    add: (num1: number, num2: number) => number
}

// TODO: Create a variable 'calculator' of type 'MathTool' and implement the required properties and methods.

let calculator: MathTool = {
    name: "addition",
    add: (num1: number, num2: number): number => {
        return num1 + num2;
    }
}

// ------------------------------------------
// 8. Union Types with Undefined (from function.ts)
// ------------------------------------------
// TODO: Create a variable 'optionalMessage' that can be a string or undefined, and initialize it to undefined.

let optionalMessage: (string | undefined) = undefined;
