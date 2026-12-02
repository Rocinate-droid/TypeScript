/**
 * ============================================================================
 *              WEEK 1 TYPESCRIPT — PRACTICE CHALLENGE FILE
 * ============================================================================
 * Instructions:
 *  - Work through each challenge in order.
 *  - Replace every `TODO` comment or `any` placeholder with your own solution.
 *  - The file should compile with ZERO TypeScript errors when you are done.
 *  - Do NOT use built-in utility types (Partial, Required, Readonly, Pick, Omit)
 *    unless the challenge explicitly says you can.
 *  - Use `npx tsc --noEmit` to check your work.
 * ============================================================================
 */

export {}; // Keeps this file as an isolated module


// ============================================================================
// 🟢 TIER 1 — FOUNDATIONS
// ============================================================================

// ----------------------------------------------------------------------------
// CHALLENGE 1: Type Annotations & Inference
// ----------------------------------------------------------------------------
// 1a. Annotate these variables with the correct explicit types.
let productName: string = "TypeScript Handbook";   // TODO: add explicit type annotation
let price: number = 29.99;                         // TODO: add explicit type annotation
let inStock: boolean = true;                        // TODO: add explicit type annotation

// 1b. Fix the function below so it:
//     - Takes a `quantity` (number) and `discount` (number, default = 0)
//     - Returns the total price (number) after applying the discount percentage
function calcTotal(quantity: number, discount: number = 0): number {
    // TODO: fix parameter types and return type
    return quantity * price * (1 - discount / 100);
}


// ----------------------------------------------------------------------------
// CHALLENGE 2: Arrays & Tuples
// ----------------------------------------------------------------------------
// 2a. Declare an array that can hold ONLY strings.
let tags: string[] = ["typescript", "javascript", "node"];  // TODO: fix the type

// 2b. Declare an array that can hold strings OR numbers.
let mixedList: (string | number)[] = [1, "two", 3, "four"];  // TODO: fix the type

// 2c. Declare a tuple that represents a [latitude, longitude] pair (both numbers).
let coordinates: [latitude:number, longitude:number] = [51.5074, -0.1278];  // TODO: fix the type to be a proper tuple

// 2d. Declare a tuple that represents a user entry: [id: number, username: string, isAdmin: boolean]
let userEntry: [id: number, username: string, isAdmin: boolean] = [42, "alex_99", false];  // TODO: fix the type


// ----------------------------------------------------------------------------
// CHALLENGE 3: Object Types, Optional & Readonly
// ----------------------------------------------------------------------------
// 3. Define an inline object type for `product` with these requirements:
//    - `id`          -> readonly number
//    - `name`        -> string
//    - `price`       -> number
//    - `category`    -> string
//    - `description` -> optional string
//    - `tags`        -> array of strings

let product: { readonly id:  number,
    name: string;
    price: number;
    category: string;
    description?: string;
    tags: string[]
} = {  // TODO: replace `any` with a proper inline object type
    id: 101,
    name: "Wireless Mouse",
    price: 25.99,
    category: "Electronics",
    tags: ["wireless", "usb"],
};

// This line should cause a TypeScript error once you fix the type above.
// Uncomment it to verify:
// product.id = 999; // Should error: id is readonly


// ----------------------------------------------------------------------------
// CHALLENGE 4: Enums & Literal Types
// ----------------------------------------------------------------------------
// 4a. Create a numeric enum `OrderStatus` with values:
//     PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED

// TODO: declare the enum here

enum OrderStatus {
    PENDING,
    PROCESSING,
    SHIPPED,
    DELIVERED,
    CANCELLED
}

// 4b. Create a type alias `PaymentMethod` that is a union of string literals:
//     'credit_card' | 'debit_card' | 'paypal' | 'crypto'

// TODO: declare the type alias here

type PaymentMethod = 'credit_card' | 'debit_card' | 'paypal' | 'crypto';

// 4c. Declare a variable `currentStatus` of type `OrderStatus` set to SHIPPED.
// TODO: declare the variable

let currentStatus: OrderStatus = OrderStatus.SHIPPED;

// 4d. Declare a variable `chosenPayment` of type `PaymentMethod` set to 'paypal'.
// TODO: declare the variable

let chosenPayment: PaymentMethod = 'paypal';

// ----------------------------------------------------------------------------
// CHALLENGE 5: Union Types, `unknown`, and Type Narrowing
// ----------------------------------------------------------------------------
// 5. Complete this function. It accepts a value that can be a string, number,
//    or boolean. It should:
//    - If string  -> return the string in UPPERCASE
//    - If number  -> return the number rounded to 2 decimal places (.toFixed(2))
//    - If boolean -> return the string "YES" if true, "NO" if false

function formatValue(value: string | number | boolean): string {
    // TODO: implement using typeof narrowing
    if(typeof value === "string") {
        return value.toUpperCase()
    } else if (typeof value === "number") {
        return value.toFixed(2)
    } else {
        return value ? "YES" : "NO"
    }
}


// ----------------------------------------------------------------------------
// CHALLENGE 6: Functions — void, never, callbacks
// ----------------------------------------------------------------------------
// 6a. Write a function `logError` that accepts a `message: string` and
//     returns nothing (void). It should console.log the message.

// TODO: implement logError

function logError(message: string) : void {
    console.log(message)
}

// 6b. Write a function `throwFatal` that accepts a `reason: string`
//     and NEVER returns (it always throws an Error).

// TODO: implement throwFatal

function throwFatal(reason: string) : never {
    throw new Error(reason)
}

// 6c. Write a higher-order function `withLogging` that:
//     - Accepts `label: string` and a callback `fn: () => void`
//     - Logs "> Starting: <label>", calls fn(), then logs "Done: <label>"

// TODO: implement withLogging

function withLogging(label: string, fn:() => void){
    console.log(`> Starting: ${label}`)
    fn()
    console.log(`Done: ${label}`)
}

// ----------------------------------------------------------------------------
// CHALLENGE 7: interfaces vs type aliases
// ----------------------------------------------------------------------------
// 7a. Define an INTERFACE `Vehicle` with:
//     - make: string
//     - model: string
//     - year: number
//     - start(): void  (method signature)

// TODO: declare the interface

interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;
}


// 7b. Extend `Vehicle` with an interface `ElectricVehicle` that adds:
//     - batteryCapacityKwh: number
//     - range: number

// TODO: declare the extended interface

interface ElectricVehicle extends Vehicle {
    batterCapacityKwh: number,
    range: number
}


// 7c. Create a TYPE ALIAS `Person` with: name: string, age: number
//     Create a TYPE ALIAS `Employee` that INTERSECTS Person with:
//     { employeeId: string; department: string }

// TODO: declare the type aliases

type Person = {
    name: string,
    age: number
}

type Employee = Person & {
    employeeId: string;
    department: string;
}



// 7d. Create one object that satisfies `ElectricVehicle` and one that satisfies `Employee`.

// TODO: declare the objects

let obj1: ElectricVehicle = {
    make: "Suzuki",
    model: "Ritz",
    year: 2011,
    batterCapacityKwh: 5000,
    range: 2000,
    start: () => {
        console.log("Engine started")
    }
}

let obj2: Employee = {
    name : "srj",
    age: 21,
    employeeId: "21",
    department: "Sales"
}


// ============================================================================
// 🟡 TIER 2 — TYPE SYSTEM MECHANICS
// ============================================================================

// ----------------------------------------------------------------------------
// CHALLENGE 8: Discriminated Unions & Exhaustive Switch
// ----------------------------------------------------------------------------
// 8. You have three shape types. Complete the `getArea` function using a
//    switch on the discriminator so TypeScript narrows correctly.
//    Add a `default` branch that assigns `shape` to a `never` variable —
//    TypeScript will error there if you ever forget a case.

type Circle    = { kind: "circle";    radius: number };
type Rectangle = { kind: "rectangle"; width: number; height: number };
type Triangle  = { kind: "triangle";  base: number;  height: number };
type Shape     = Circle | Rectangle | Triangle;

function getArea(shape: Shape): number {
    // TODO: implement switch on shape.kind
    let area : number;
    switch (shape.kind) {
        // Circle    -> Math.PI * radius * radius
        case "circle":
            area =  Math.PI * shape.radius * shape.radius
            break;
        // Rectangle -> width * height
        case "rectangle":
            area = shape.width * shape.height
            break;
        // Triangle  -> 0.5 * base * height
        case "triangle":
            area = 0.5 * shape.base * shape.height  
            break;
        default:
            const exhaustiveCheck: never = shape;
            throw new Error(`Unhandled shape kind: ${exhaustiveCheck}`);
    }
    return area;
    // default   -> assign shape to a `never` typed variable to enforce exhaustiveness
}


// ----------------------------------------------------------------------------
// CHALLENGE 9: User-Defined Type Guard (Type Predicate)
// ----------------------------------------------------------------------------
// 9. Write a type guard function `isCircle` that takes a `Shape` and
//    uses the return type `shape is Circle` (a type predicate).
//    Then use it inside `describeShape` to safely access `shape.radius`.

function isCircle(shape: Shape): shape is Circle {
    // TODO: implement
    if(shape.kind == "circle"){
        return true;
    } else {
        return false;
    }
}

function describeShape(shape: Shape): string {
    // TODO: use `isCircle` to return:
    //   "Circle with radius <X>" or "Not a circle"
    if(isCircle(shape)) {
        return `Circle with radius ${shape.radius}`
    } else {
        return `Not a circle`
    }
}


// ----------------------------------------------------------------------------
// CHALLENGE 10: Generics
// ----------------------------------------------------------------------------
// 10a. Write a generic function `firstItem<T>` that takes an array of T
//      and returns the first element, or `undefined` if the array is empty.

// TODO: implement firstItem

function firstItem<T>(arr:T[]): T | undefined{
    return arr[0];
}

// 10b. Write a generic function `filterBy<T>` that takes:
//      - arr: T[]
//      - predicate: (item: T) => boolean
//      and returns a new T[] with only items where predicate is true.

// TODO: implement filterBy

function filterBy<T>(arr:T[],predicate: (item: T) => boolean) {
    const result: T[] = [];
    
    for (const item of arr) {
        if (predicate(item)) {
            result.push(item);
        }
    }
    
    return result;

}
// 10c. Write a generic type `Nullable<T>` that makes T also accept `null`.
//      Example: Nullable<string> -> string | null

// TODO: declare the type alias


// 10d. Write a generic function `mergeObjects<T extends object, U extends object>`
//      that merges two objects and returns type T & U.

// TODO: implement mergeObjects


// ============================================================================
// 🔴 TIER 3 — ADVANCED TYPE DERIVATION
// ============================================================================

// ----------------------------------------------------------------------------
// CHALLENGE 11: typeof & keyof
// ----------------------------------------------------------------------------
// 11. Given the runtime config object below:
//     a) Derive its TypeScript type as `Config` using `typeof`.
//     b) Derive its keys as a union type `ConfigKey` using `keyof`.
//     c) Write a generic function `getConfig<K extends ConfigKey>`
//        that takes a key and returns the value typed as `Config[K]`.

const appSettings = {
    theme: "dark",
    language: "en",
    notificationsEnabled: true,
    maxRetries: 3,
} as const;

// TODO: a) type Config = ...

// TODO: b) type ConfigKey = ...

// TODO: c) function getConfig<K extends ConfigKey>(key: K): Config[K] { ... }


// ----------------------------------------------------------------------------
// CHALLENGE 12: Indexed Access Types
// ----------------------------------------------------------------------------
// 12. Using ONLY indexed access (no copy-pasting of types!), derive:
//     a) `OrderType`   -> the type of a single order object
//     b) `ItemType`    -> the type of a single item inside an order
//     c) `AddressType` -> the type of the shipping address

export type OrdersResponse = {
    success: boolean;
    orders: {
        orderId: string;
        total: number;
        shippingAddress: {
            street: string;
            city: string;
            country: string;
            zip: string;
        };
        items: {
            sku: string;
            name: string;
            qty: number;
            unitPrice: number;
        }[];
    }[];
};

// TODO: a) export type OrderType = ...

// TODO: b) export type ItemType = ...

// TODO: c) export type AddressType = ...


// ----------------------------------------------------------------------------
// CHALLENGE 13: Mapped Types (NO built-ins allowed!)
// ----------------------------------------------------------------------------
// 13. Using ONLY the mapped type syntax `{ [K in keyof T]: ... }`,
//     implement these utility types yourself:

// 13a. MyPartial<T>  -> makes all properties optional
type MyPartial<T> = any; // TODO: replace `any`

// 13b. MyRequired<T> -> makes all properties required (remove optionality)
type MyRequired<T> = any; // TODO: replace `any`

// 13c. MyReadonly<T> -> makes all properties readonly
type MyReadonly<T> = any; // TODO: replace `any`

// 13d. MyRecord<K extends string, V> -> maps keys K to value type V
type MyRecord<K extends string, V> = any; // TODO: replace `any`

// 13e. Stringify<T>  -> keeps all keys of T but forces all values to `string`
type Stringify<T> = any; // TODO: replace `any`

// --- Verify (these should not produce errors once implemented) ---
type SampleType = { id: number; name: string; active?: boolean };

type T13a = MyPartial<SampleType>;
type T13b = MyRequired<SampleType>;
type T13c = MyReadonly<SampleType>;
type T13d = MyRecord<"a" | "b" | "c", number>;
type T13e = Stringify<SampleType>;


// ----------------------------------------------------------------------------
// CHALLENGE 14: Mapped Type Modifiers (-readonly, -?)
// ----------------------------------------------------------------------------
// 14. Create a type `Mutable<T>` that REMOVES both `readonly` AND `?`
//     from all properties. Use the `-readonly` and `-?` modifier syntax.

type Mutable<T> = any; // TODO: replace `any`

// Verification:
type LockedConfig = {
    readonly host: string;
    readonly port?: number;
    readonly ssl?: boolean;
};

// UnlockedConfig should become: { host: string; port: number; ssl: boolean }
type UnlockedConfig = Mutable<LockedConfig>;


// ----------------------------------------------------------------------------
// CHALLENGE 15: Conditional Types
// ----------------------------------------------------------------------------
// 15a. Write `IsArray<T>` -> returns `true` if T is an array, `false` otherwise.
type IsArray<T> = any; // TODO: replace `any`

// 15b. Write `UnwrapArray<T>` -> if T is an array, return its element type; else return T.
type UnwrapArray<T> = any; // TODO: replace `any`

// 15c. Write `UnwrapPromise<T>` -> if T is Promise<U>, return U; else return T.
type UnwrapPromise<T> = any; // TODO: replace `any`

// --- Verify ---
type C15a1 = IsArray<string[]>;              // true
type C15a2 = IsArray<number>;                // false
type C15b1 = UnwrapArray<string[]>;          // string
type C15b2 = UnwrapArray<number>;            // number
type C15c1 = UnwrapPromise<Promise<{ id: number }>>; // { id: number }
type C15c2 = UnwrapPromise<string>;          // string


// ----------------------------------------------------------------------------
// CHALLENGE 16: The `infer` Keyword
// ----------------------------------------------------------------------------
// 16a. Write `GetReturnType<T>` -> if T is a function, extract its return type;
//      otherwise return `never`.
//      (This is exactly what the built-in ReturnType<T> does internally!)

type GetReturnType<T> = any; // TODO: replace `any`

// 16b. Write `GetFirstParam<T>` -> if T is a function, extract the type of
//      its FIRST parameter; otherwise return `never`.

type GetFirstParam<T> = any; // TODO: replace `any`

// --- Verify ---
function fetchUser(id: number): Promise<{ name: string; id: number }> {
    return Promise.resolve({ name: "Alex", id });
}
function greet(name: string, age: number): void {}

type C16a1 = GetReturnType<typeof fetchUser>; // Promise<{ name: string; id: number }>
type C16a2 = GetReturnType<typeof greet>;     // void
type C16a3 = GetReturnType<string>;           // never
type C16b1 = GetFirstParam<typeof greet>;     // string
type C16b2 = GetFirstParam<typeof fetchUser>; // number
type C16b3 = GetFirstParam<boolean>;          // never


// ----------------------------------------------------------------------------
// CHALLENGE 17: BOSS CHALLENGE — Combine Everything
// ----------------------------------------------------------------------------
/**
 * Build a type-safe form validation system.
 *
 * Given `LoginForm` below, derive all the following WITHOUT rewriting keys
 * manually. Everything must be derived from `LoginForm`.
 *
 * a) LoginFormOptional  -> All fields optional      (use your MyPartial)
 * b) LoginFormErrors    -> Same keys, all values are `string` (error messages)
 * c) LoginFormTouched   -> Same keys, all values are `boolean` (interaction tracking)
 * d) LoginFormKeys      -> A union of all keys of LoginForm (use keyof)
 * e) Write a generic function `validateField<K extends LoginFormKeys>` that:
 *    - Takes `key: K` and `value: LoginForm[K]`
 *    - Returns a `string` error message, or `null` if valid
 *    - Implement any logic you like (e.g., email must contain "@",
 *      password must be at least 8 chars, rememberMe always valid)
 */

type LoginForm = {
    email: string;
    password: string;
    rememberMe: boolean;
};

// TODO: a) type LoginFormOptional = ...

// TODO: b) type LoginFormErrors = ...

// TODO: c) type LoginFormTouched = ...

// TODO: d) type LoginFormKeys = ...

// TODO: e) function validateField<K extends LoginFormKeys>(key: K, value: LoginForm[K]): string | null { ... }


// ============================================================================
// SELF-CHECK QUESTIONS (answer in comments — no peeking at notes!)
// ============================================================================
/**
 * Q1. What is the difference between `unknown` and `any`?
 * A1: TODO
 *
 * Q2. When would you use `interface` over `type`, and vice versa?
 * A2: TODO
 *
 * Q3. What does the `-?` modifier do in a mapped type?
 * A3: TODO
 *
 * Q4. What is a discriminated union and why is it preferred over plain unions?
 * A4: TODO
 *
 * Q5. What does `infer` do, and why can't you use it outside a conditional type?
 * A5: TODO
 *
 * Q6. What is the difference between `as const` and a type annotation?
 * A6: TODO
 *
 * Q7. What does the `satisfies` operator do differently from a type annotation?
 * A7: TODO
 *
 * Q8. Why does `never` matter in exhaustive switch statements?
 * A8: TODO
 */
