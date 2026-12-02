// =============================================================
// logger.ts — Test Output Logger
// Topic: Classes, private properties, default export
// =============================================================

// DEFAULT EXPORT: This file's single main export.
// Imported without curly braces: import TestLogger from './logger.js'
export default class TestLogger {

    // 'private' means this property is ONLY accessible inside this class.
    // Trying to access logger.prefix from outside will cause a compile-time error.
    private prefix: string;

    // constructor: stores the prefix label used to tag every log line
    constructor(prefix: string) {
        this.prefix = prefix;
    }

    // Logs a successful message to the console, tagged with the prefix
    log(message: string) {
        console.log(`${this.prefix} ${message}`)
    }

    // Logs an error message to the console, tagged with the prefix and ❌
    error(message: string) {
        console.log(`${this.prefix} ❌ ERROR:${message}`)
    }
}