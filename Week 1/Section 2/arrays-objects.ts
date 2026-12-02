let hobbies = ['Sports', 'Cooking'];
let hobbies2 : string[];


let users: (string | number)[];
// above is a array

users = [1, 'Max', 30, 'Anna'] // this is valid

let users2: Array<string | number>; // generic type

let possibleResults: [number,number];
// this is a tuple
// it can only store two values and it has to be in the order we define

possibleResults = [1,-1]; //valid
//possibleResults = [1]; //error
//possibleResults = [1,'Max']; //error

let user: {
    name: string,
    age: number | string;
    hobbies: string[];
    role: [number, string]
} = {
    name: 'Anna',
    age: 24,
    hobbies: ['Sports', 'Cooking'],
    role: [2, 'author']
}
// above is a object with typed properties

let val: {} = 'some text'; 
// this is not object, 
// it just means any type that is not null

let data: Record<string, number | string>;
// Record type is a generic type
// it must be an object with key value pairs
// in this the key will be string and value will be number or string

data = {
    entry1: 1,
    entry2: 'some string'
};