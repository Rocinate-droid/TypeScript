// Code goes here!

const userName = 'Max';

// userName = 'Anna'; 
let age = 30;

var newAge = 29;

// var is function‑scoped: ignores block boundaries (if, for, {} blocks).
// Can leak outside blocks, causing subtle bugs.

//let Block‑scoped: only accessible inside the nearest {}.
// Prevents accidental leakage.

// const: Also block‑scoped.
// Must be initialized at declaration.
// Binding cannot be reassigned.

// Arrow Functions

const add = (a:number, b:number=1) =>  a + b; 
// when a single expression is returned, 
// we can omit the curly braces and return keyword
// default arguments
// default args must be passed at last and not at last


console.log(add(5));

const hobbies = ['Sports', 'Cricket'];
const activeHobbies = ['Hiking'];

activeHobbies.push(...hobbies); //spread operator

const person = {
    name: 'Max'
};

const copiedPerson = {...person}; // copy of object can be created in this way and not just copy of pointer

// rest parameters

const add2 = (...numbers: number[]) => {
    let result = 0;
    numbers.reduce((curResult, curValue) => {
        
    }, 0)
};

