
let username: string; // it specifies that the variable will store a number

// some built in types are string, boolean, number, null and undefined

username = 'Max'; // this is valid, type annotation
let userAge = 18; // initial value is number so ts infers it as a number


// Vanilla js also has the concept of value types
// but it doesn't have the explicit type definitions
// that we have in typescript

function add(a:number, b=10) {
    return a+b;
}

add(10);
add(10,5);