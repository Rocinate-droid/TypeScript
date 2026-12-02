let userRole = 0; // 0 -> admin, 1 -> editor, 2 -> viewer

enum Role {
    ADMIN,
    EDITOR,
    VIEWER
} 
// enum only assign values which is defined in enum
// it is used to assign values to a variable 
// which can have only specific values


let userRole2: Role = Role.ADMIN;
let userRole3: Role = 0;  // this is allowed because it is 0 indexed
// let userRole4: Role = 4;  
// this is not allowed because it is not 0,1 or 2
// also not allowed to assign any other type


//if this file is ran it will create a 
// .js file
// because enum is ts specific feature
// and it is compiled down to js file

let userRole5: 'admin' | 'editor' | 'guest';
userRole5 = 'editor';
// this is an alternative of enum
// which is more readable and maintainable
// and also type safe
// and also it is compiled down to js file

// literal types are used when we want to 
// assign a value to a variable 
// which can have only specific values

/**
 * Type Aliases, Union Types, and String Literal Types:
 * 
 * 1. Type Alias (`type newRole`):
 *    The `type` keyword defines a custom name (alias) for any TypeScript type. 
 *    This allows you to reuse complex types throughout your codebase, making 
 *    your code DRY (Don't Repeat Yourself) and easier to maintain.
 * 
 * 2. String Literal Types (`'admin'`, `'editor'`, `'guest'`):
 *    Instead of allowing any string, literal types restrict the value to a specific 
 *    exact set of strings. TypeScript will enforce compile-time validation so 
 *    that any other string value (e.g., `'manager'`) will cause an error.
 * 
 * 3. Union Types (`|` operator):
 *    The pipe symbol (`|`) represents a Union Type (logical OR). It specifies that 
 *    a variable of type `newRole` can hold the value `'admin'` OR `'editor'` OR `'guest'`.
 * 
 * 4. JavaScript Compilation:
 *    Unlike enums, TypeScript type aliases are purely compile-time annotations. 
 *    They are completely stripped away when compiled to JavaScript, resulting in zero 
 *    runtime performance overhead.
 */
type newRole = 'admin' | 'editor' | 'guest';
