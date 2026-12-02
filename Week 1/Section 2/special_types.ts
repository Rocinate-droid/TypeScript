let a: null | string;

a = 'Hi!';

a = null;

// null types is helpful 
// if in the future you want a value

let b: string | undefined
b = 'Hi!'
b = undefined;

// null and undefined are diffrent, 
// null means no value, 
// undefined means no value assigned

// 1. DOM Selection:
// document.getElementById returns `HTMLElement | null` because the element might not exist in HTML.
// We use Type Assertion (`as HTMLInputElement`) so TypeScript knows it's an <input> element.
//const inputEL = document.getElementById('user-name')!;

const inputEL = document.getElementById('user-name') as HTMLInputElement | null; // type casting

// use of '!' is called as type assertion
// this type of assertion is called non-null assertion

// 2. Type Narrowing (Null Check):
// Checking `if (!inputEL)` acts as a type guard. If `inputEL` is null, it throws an error.
// After this check, TypeScript safely narrows the type by removing `null`.

// if(!inputEL) {
//     throw new Error('Element not found');
// }

// 3. Accessing Property:
// Since inputEL is asserted as HTMLInputElement and confirmed not null,
// TypeScript allows accessing `.value` safely.
console.log(inputEL?.value);

// use of '?' is called as optional chaining
// it basically says that only to access the value if its not null or undefined
// if the value is null or undefined, it will return undefined


