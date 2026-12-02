let names: Array<string> = ['John', 'Jane', 'Bob'];
// this is a flexible generic array type where multiple types can be stored in it
let values: Array<string | number | boolean> = ["John", 25, true];

type DataStore<T> = {
    [key: string]: T
};

let store: DataStore<string | boolean> = {
    name: "John",
    age: "25",
    email: "[EMAIL_ADDRESS]"
};

// above is an example of generic type annotation.
// the type annotation is string | boolean, which means it can store string or boolean values.
// the values are : string | number | boolean, which means it can store string, number, or boolean values.

// below is an example of tuple type annotation.

function merge<T>(a: T,b: T){
    return [a,b]
}

// above is a generic function annotation.
// this means the function can take any type of arguments and return an array of that type.
// <T> is a type parameter, which is a placeholder for a type.
// T can be any type, such as string, number, boolean, etc.

// now we are using the generic function.
let result = merge(1, 2);
console.log(result); // output: [1, 2]

function mergeObj<T extends object>(a: T, b: T){
    return {...a,...b};
}

//above is an example of generic function annotation.
// where an object is returned by using the spread syntax and merge 
// extends is used to constrain the type of arguments
// this means that the arguments must be objects