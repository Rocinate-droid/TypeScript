type User = {
    name: string;
    age: number
};

type UserKeys = keyof User;

// keyof is used to get the keys of an object.
// so UserKeys will be "name" | "age".

// validKey is constrained to only accept valid keys of the User type ("name" | "age")
let validKey: UserKeys;
validKey = "name"; // Valid
// validKey = "email"; // Error: Type '"email"' is not assignable to type 'UserKeys'


// --- Real-world Use Case: Type-Safe Property Getters ---
//
// In plain JavaScript, accessing properties dynamically (e.g., obj[key]) is highly error-prone.
// If someone passes a misspelled key, JS returns 'undefined', which often causes runtime crashes.
//
// By combining generics and 'keyof', we create a function that ensures compile-time safety:
//
// 1. T extends object: Assures the first argument is an object.
// 2. U extends keyof T: Enforces that the second argument 'key' must be a valid key of 'T'.
// 3. Return Type: TypeScript automatically infers the precise return type of obj[key] 
//    based on the key passed (e.g., string for 'name', number for 'age').
function getProp<T extends object, U extends keyof T>(obj: T, key: U) {
    const val = obj[key];
    // Runtime safety check (in case raw JS consumers call this function)
    if (val === undefined || val === null) {
        throw new Error('Accessing undefined or null value');
    }
    return val;
}

const user = { 
    name: 'Max',
    age: 35
};

// TypeScript knows 'age' is a valid key of 'user'.
// It infers 'val' strictly as a 'number'.
const val = getProp(user, 'age'); 

// const invalidVal = getProp(user, 'email'); 
// ^ Error: Argument of type '"email"' is not assignable to parameter of type '"name" | "age"'.