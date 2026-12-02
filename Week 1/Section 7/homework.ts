/**
 * SECTION 7 HOMEWORK ASSIGNMENTS
 * 
 * Instructions:
 * Complete the TODOs in each exercise below. Check with your IDE/compiler
 * to make sure there are no type errors and the types resolve correctly.
 */

// ==========================================
// EXERCISE 1: Intersection Types & Index Signatures
// ==========================================

// TODO: Create a base type 'Field' with 'id' (string) and 'label' (string)
type Field = {
    id: string;
    label: string;
};

// TODO: Create a type 'TextField' with 'placeholder' (string) and 'maxLength' (number)
type TextField = {
    placeholder: string,
    maxLength: number
};


// TODO: Create an intersection type 'FormElement' combining 'Field' and 'TextField'
type FormElement = Field & TextField;

// TODO: Create a type 'FormState' that maps field IDs (strings) to values (string | number | boolean)
// Hint: Use an index signature.
type FormState = {
    [IDs:string] : string|number|boolean
};


// Test your types (uncomment below and make sure they compile without errors):
const usernameField: FormElement = {
    id: 'user-1',
    label: 'Username',
    placeholder: 'Enter username',
    maxLength: 20
};

const state: FormState = {
    'user-1': 'Vipul',
    'remember-me': true,
    'attempts': 3
};



// ==========================================
// EXERCISE 2: Discriminated Unions & Custom Type Guards
// ==========================================

type MessageEvent = {
    type: 'message';
    sender: string;
    text: string;
};

type StatusEvent = {
    type: 'status';
    userId: string;
    online: boolean;
};

type CallEvent = {
    type: 'call';
    caller: string;
    durationSec: number;
};

// TODO: Create a union type 'AppEvent' which can be any of the three event types above
type AppEvent = MessageEvent | StatusEvent | CallEvent;

// TODO: Write a custom type guard function that asserts if an event is a MessageEvent
// Hint: You must change the return type to a type predicate (e.g., event is MessageEvent)
function isMessageEvent(event: AppEvent): event is MessageEvent  {
    return event.type === 'message';
    // TODO: Implement the type guard
}

// TODO: Write a function 'handleEvent' that takes an AppEvent and returns a string:
// - MessageEvent: "Message from <sender>: <text>"
// - StatusEvent: "User <userId> is <online ? 'online' : 'offline'>"
// - CallEvent: "Call from <caller> lasted <durationSec> seconds"
// Use type narrowing (via type guard or discriminated union check) to implement this.
function handleEvent(event: AppEvent): string {
    // TODO: Implement logic and ensure type safety
    if (event.type === 'message') {
        return `Message from ${event.sender}: ${event.text}`
    } else if (event.type === 'status'){
        return `User ${event.userId} is ${event.online ? 'online' : 'offline'}`
    } else {
        return `Call from ${event.caller} lasted ${event.durationSec} seconds`
    }
    
}


// ==========================================
// EXERCISE 3: Function Overloading
// ==========================================

// TODO: Write three overload signatures for a function 'formatDate' that can:
// 1. Accept a 'Date' object and return a string (e.g., 'YYYY-MM-DD').
// 2. Accept a timestamp as a 'number' and return a string (e.g., 'YYYY-MM-DD').
// 3. Accept an object with '{ year: number; month: number; day: number }' and return a string (e.g., 'YYYY-MM-DD').

// TODO: Implement the formatDate function with a compatible implementation signature
function formatDate(input: any): string {
    // TODO: Implement the format logic checking the type of 'input' at runtime
    if (input instanceof Date) {
        return String(input);
    } else if (typeof input === 'number') {
        return String(input);
    } else if (typeof input === 'object') {
        return String(input);
    }

    return undefined
    
}

/*
// Test calls (uncomment below to verify):
const dateStr1 = formatDate(new Date('2026-08-08'));
const dateStr2 = formatDate(1773014400000); // timestamp
const dateStr3 = formatDate({ year: 2026, month: 8, day: 8 });
*/


// ==========================================
// EXERCISE 4: Const Assertions (as const) & satisfies
// ==========================================

// TODO: Create a read-only array of supported roles ('admin', 'editor', 'viewer') using 'as const'
const allowedRoles = []; 

// Define a type representing Theme configuration
type ThemeConfig = {
    primary: string;
    secondary: string;
};

// TODO: Define a 'themeSettings' object with configurations for 'light' and 'dark' themes.
// Use the 'satisfies' operator to validate that 'themeSettings' matches 'Record<string, ThemeConfig>'
// but keeps exact key type safety (do NOT use type annotation ': Record<string, ThemeConfig>')
const themeSettings = {}; 

// Verification tasks to think about:
// 1. Verify that 'allowedRoles' is read-only and that you cannot push/pop values.
// 2. Verify that 'themeSettings.light.primary' is valid.
// 3. Verify that 'themeSettings.solarized' raises a compiler error because it is not defined in the literal.
// 4. (Thought exercise) If you had used ': Record<string, ThemeConfig>' instead of 'satisfies', 
//    would 'themeSettings.solarized' raise an error? Why or why not?
