/**
 * Discriminated Unions and Type Guards in TypeScript
 * 
 * This file demonstrates:
 * 1. Discriminated Union pattern (using a common literal type property like 'type' to distinguish types).
 * 2. Type Guarding/Narrowing (using conditional checks to narrow down a union type to a specific type).
 */

// Define a type for file source
type FileSource = { 
    type: 'file'; // Literal type ('type' is the discriminator)
    path: string;
};

// Example object matching the FileSource shape
const fileSource: FileSource = {
    type: 'file',
    path: 'some/path/to/file.csv', // Fixed syntax error: comma instead of semicolon
};

// Define a type for database source
type DBSource = { 
    type: 'db'; // Literal type ('type' is the discriminator)
    connectionUrl: string;
};

// Example object matching the DBSource shape
const dbSource: DBSource = {
    type: 'db',
    connectionUrl: 'postgres://username:password@host:port/database', // Fixed syntax error: comma instead of semicolon
};

// Union type: A source can be either a FileSource OR a DBSource
type Source = FileSource | DBSource;

/**
 * Loads data from a given source.
 * Demonstrates Type Guarding / Type Narrowing.
 * 
 * @param source The source to load data from (Union type: FileSource | DBSource)
 */

/**
 * Approach 3: User-Defined Type Guard (Function Type Guard)
 * 
 * In TypeScript, simple helper functions returning a boolean do not narrow types.
 * To narrow a type using a helper function, we must use a **Type Predicate**:
 * `parameterName is Type` as the return type.
 * 
 * @param source The source to inspect
 * @returns A type predicate indicating if source is a FileSource
 */
function isFile(source: Source): source is FileSource {
    return source.type === 'file';
}

// Example usage of the user-defined type guard:
// if (isFile(source)) {
//     // TypeScript now narrows `source` to `FileSource` because of the type predicate.
//     console.log(source.path);
// } else {
//     // TypeScript automatically narrows `source` to `DBSource` in the else block.
//     console.log(source.connectionUrl);
// }


function loadData(source: Source) {
    // Approach 1: Property check ('in' operator type guard)
    // if ('path' in source) {
    //     console.log(source.path); // TypeScript narrows source type to FileSource
    // }

    // Approach 2: Discriminated Union check (Preferred when a common literal property is present)
    if (source.type === 'file') {
        // Within this block, TypeScript automatically narrows `source` to `FileSource`.
        // We can safely access source.path.
        console.log(`Loading file from: ${source.path}`);
        return;
    }
    
    // Outside the 'file' check, TypeScript knows `source` must be a `DBSource`
    // because we returned early. This is called control flow based type analysis.
    // We can safely access source.connectionUrl.
    console.log(`Connecting to database at: ${source.connectionUrl}`);
}

// The above is called the discriminated union pattern of type guards.
