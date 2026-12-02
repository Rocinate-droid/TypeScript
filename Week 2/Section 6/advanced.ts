// ==========================================================
// Getters, Setters, Backing Properties & Validation in TypeScript
// ==========================================================

class AdvancedUser {
    // 1. Backing Properties:
    // We store the actual data in protected/private fields (often prefixed with an underscore `_`).
    // This avoids infinite recursion: calling `this.firstName = ...` inside a `firstName` 
    // setter would call the setter again repeatedly, leading to a stack overflow.
    protected _firstName: string = '';
    private _lastName: string = '';

    // 2. Constructors are optional:
    // If you don't define a constructor, TypeScript/JavaScript automatically provides 
    // a default empty constructor: `constructor() {}`.
    /*
    constructor(private firstName: string, private lastName: string) {}
    */

    // 3. Setters (`set`):
    // - Used to intercept and validate or transform values before assigning them to internal state.
    // - Invoked using assignment syntax like a normal property: `user.firstName = 'Max';` (do NOT call as a function).
    set firstName(name: string) {
        if (name.trim() === '') {
            throw new Error('Invalid first name.');
        }
        this._firstName = name; // Assigning directly to the private backing field
    }

    set lastName(name: string) {
        if (name.trim() === '') {
            throw new Error('Invalid last name.');
        }
        this._lastName = name; // Assigning directly to the private backing field
    }

    // 4. Getters (`get`):
    // - Used to read or compute values dynamically when accessed.
    // - Accessed like a property without parentheses: `console.log(user.fullName);`
    // - Access modifiers (`public`, `private`, `protected`) can be used on getters and setters too.
    get fullName(): string {
        return `${this._firstName} ${this._lastName}`.trim();
    }

    // 5. Static Properties and Methods:
    // - Bound directly to the class itself, NOT to instances created with `new`.
    // - Accessed directly via `ClassName.property` or `ClassName.method()`.
    // - Useful for constants, configuration, and helper/utility functions (like `Math.PI` or `Array.from()`).
    // - Note: Static methods cannot access instance properties (`this.name`) because no instance exists in static scope.
    static eid: string = 'USER';

    static greet(): void {
        console.log('Hello from AdvancedUser!');
    }
}

// ==========================================================
// Instantiation and Usage
// ==========================================================

// Accessing static property and method directly on the class (no instance needed)
console.log(AdvancedUser.eid);   // Outputs: "USER"
AdvancedUser.greet();             // Outputs: "Hello from AdvancedUser!"

// Creating an instance using the default empty constructor
const madmax = new AdvancedUser();

// Using setters with assignment syntax (triggers validation)
madmax.firstName = 'Max';
madmax.lastName = 'Rockatansky';

// Using the getter like a regular property (no parentheses needed)
console.log(madmax.fullName); // Outputs: "Max Rockatansky"

// Example of validation error:
try {
    madmax.lastName = ''; // Throws: Error('Invalid last name.')
} catch (error) {
    console.error((error as Error).message);
}

// ==========================================================
// 6. Inheritance & Protected Access Modifier
// ==========================================================

// `extends` keyword allows `Employee` (child/derived class) to inherit 
// properties, getters, setters, and methods from `AdvancedUser` (parent/base class).
class Employee extends AdvancedUser {
    constructor(public jobTitle: string) {
        // `super()` is required in derived constructors before accessing `this`.
        // It executes the parent class's constructor.
        // If the parent constructor required parameters, you would pass them here: `super(param1, param2)`.
        super();
    }

    work(): void {
        // Access Modifier Comparison:
        // - `private` (_lastName): Inaccessible here; only usable inside `AdvancedUser`.
        // - `protected` (_firstName): Accessible inside `AdvancedUser` AND any subclass (`Employee`),
        //   but still hidden from outside instances (`emp._firstName` is forbidden).
        // - `public` (jobTitle, fullName): Accessible anywhere.
        console.log(`${this._firstName} is working as a ${this.jobTitle}.`);
    }
}

// Instantiating and using the derived class
const employee = new Employee('Software Engineer');
employee.firstName = 'Alice'; // Uses inherited setter from AdvancedUser
console.log(employee.fullName); // Uses inherited getter: "Alice"
employee.work();                // Outputs: "Alice is working as a Software Engineer."

// ==========================================================
// 7. Abstract Classes & Derived Concrete Classes
// ==========================================================

// `abstract class`:
// - Serves as a base blueprint/template for other classes.
// - CANNOT be instantiated directly (e.g., `new UIElement()` causes a TypeScript error).
// - Can contain both implemented methods (like `clone()`) and `abstract` method signatures
//   that derived classes are forced to implement.
abstract class UIElement {
    constructor(public identifier: string) {}

    // Concrete method shared by all classes that inherit from UIElement
    clone(targetLocation: string): void {
        console.log(`Duplicating element "${this.identifier}" to location: ${targetLocation}`);
    }

    // (Optional) Abstract methods: define a signature without a body.
    // Every derived class MUST implement this method.
    // abstract render(): void;
}

// Error: Cannot create an instance of an abstract class.
// const uiElement = new UIElement('ui-1'); 

// Concrete subclass that extends the abstract class
class SideDrawerElement extends UIElement {
    // `identifier` is forwarded to `super(identifier)` to initialize the parent property.
    // `public position` uses parameter properties to create a new field on this subclass.
    constructor(identifier: string, public position: 'left' | 'right') {
        super(identifier); // Must call `super()` with the required parent arguments
    }
}

// Instantiating the concrete derived class
const drawer = new SideDrawerElement('main-drawer', 'left');
console.log(drawer.identifier); // Inherited from UIElement: "main-drawer"
console.log(drawer.position);   // Defined in SideDrawerElement: "left"
drawer.clone('dashboard');      // Inherited method: "Duplicating element "main-drawer" to location: dashboard"

