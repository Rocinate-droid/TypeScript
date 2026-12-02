// ==========================================
// 1. Standard Class Definition in TypeScript
// ==========================================
class User {
    // In TypeScript, class properties must be explicitly declared with types upfront
    name: string;
    age: number;

    // Constructor runs when a new instance is created
    // Parameter names (n, a) do not need to match the property names (name, age)
    constructor(n: string, a: number) {
        this.name = 'Max';
        this.age = 24;
    }

    // Note: In standard JavaScript, you can assign `this.name` directly in the constructor
    // without prior declaration. However, in TypeScript, properties must be declared above.
}

// ==========================================
// 2. Shorthand Syntax: Parameter Properties
// ==========================================
class ShortcutUser {
    // `readonly`: Prevents reassignment after initialization.
    // e.g., `this.hobbies = ['new']` is forbidden, but mutating items via `this.hobbies.push('new')` is allowed.
    readonly hobbies: string[] = [];

    // Parameter Properties Shorthand:
    // Adding an access modifier (`public`, `private`, `protected`, or `readonly`)
    // directly in front of constructor parameters automatically declares and assigns the properties.
    constructor(public name: string, private age: number) {
        // Access Modifiers Summary:
        // - `public`: Accessible from anywhere (default if omitted).
        // - `private`: Accessible only within this class.
        // - `readonly`: Cannot be reassigned once initialized.
        // - Note: These are TypeScript compile-time checks and are stripped out in the compiled JavaScript.
    }

    greet() {
        // Accessing the private property `this.age` is valid here since it's within the class
        console.log('My age: ' + this.age);
    }
}

// ==========================================
// 3. Object Instantiation and Usage
// ==========================================
// Creating instances of classes using the `new` keyword
const fred = new User("Fred", 24);
const max = new ShortcutUser("Max", 24);

// Printing the instantiated objects to the console
console.log(max, fred);

