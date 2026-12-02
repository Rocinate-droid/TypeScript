/**
 * Intersection Types in TypeScript
 * 
 * An intersection type combines multiple types into one. This allows you to add 
 * together existing types to get a single type that has all the features you need.
 * An object of an intersection type will have all members of all the intersected types.
 * 
 * Syntax: TypeA & TypeB
 */

// Define a type representing structure for file data
type FileData = {
    path: string;
    content: string;
};

// Define a type representing structure for database configuration data
type DatabaseData = {
    connectionUrl: string;
    credentials: string;
};

// Define a common type representing status properties
type Status = {
    isOpen: boolean;
    errorMessage?: string; // Optional property (can be undefined)
};

/**
 * AccessFileData is an intersection type.
 * It combines all properties of FileData and Status.
 * 
 * An object of type AccessFileData must have:
 * - path (string)
 * - content (string)
 * - isOpen (boolean)
 * - errorMessage (string | undefined, optional)
 */
type AccessFileData = FileData & Status;

/**
 * AccessDatabaseData is an intersection type.
 * It combines all properties of DatabaseData and Status.
 * 
 * An object of type AccessDatabaseData must have:
 * - connectionUrl (string)
 * - credentials (string)
 * - isOpen (boolean)
 * - errorMessage (string | undefined, optional)
 */
type AccessDatabaseData = DatabaseData & Status;

