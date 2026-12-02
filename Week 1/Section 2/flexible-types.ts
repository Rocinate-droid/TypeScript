let age: any = 36; 
// here we are telling 
// ts to treat this variable as any 
// this means we can store any type of value 
// in this variable
// but this is not a good practice

age = '37';
age = "thirty seven"; // any type of value can be stored

let newAge: string | number; // we can store either a string or a number
//  these are called union types

newAge = 10;
newAge = "thirty seven";

