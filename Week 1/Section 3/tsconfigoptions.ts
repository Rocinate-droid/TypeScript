/**
 * TypeScript Compiler (tsc) & tsconfig.json Study Notes
 *
 * This file serves as a comprehensive reference guide for compiler options,
 * tsc CLI execution strategies, and managing third-party type definitions.
 */

// ============================================================================
// 1. TSCONFIG COMPILER OPTIONS (compilerOptions)
// ============================================================================

/**
 * Interface representing the key compiler options studied.
 * These parameters tell the compiler how to resolve modules, emit files,
 * and enforce type safety rules.
 */
export interface StudyCompilerOptions {
  /**
   * target: Specifies which JavaScript ECMAScript version TypeScript is compiled to.
   * Example: "esnext" (ECMAScript Next).
   */
  target: "es5" | "es6" | "es2020" | "es2022" | "esnext";

  /**
   * lib: Tells the compiler about standard library features of which JS version
   * should be available for use during coding.
   * - Node.js: ["esnext"]
   * - Frontend: ["dom", "esnext"]
   */
  lib?: string[];

  /**
   * jsx: Specifies the JSX syntax code generation style.
   * - react-jsx: modern react jsx transform syntax.
   */
  jsx?: "preserve" | "react" | "react-jsx";

  /**
   * module: Tells the compiler about the module system to output.
   * - nodenext: Node.js module resolution system.
   * - esnext: ECMAScript standard module system.
   */
  module?: "commonjs" | "amd" | "system" | "esnext" | "nodenext";

  /**
   * rootDir: Tells the compiler about the root directory of your source TypeScript files.
   * Typically configured as "./src".
   */
  rootDir?: string;

  /**
   * outDir: Tells the compiler about the output directory where compiled files should be written.
   * Typically configured as "./dist".
   */
  outDir?: string;

  /**
   * outFile: Tells the compiler to bundle the compiled modules and output them into a single file.
   * (Requires 'System' or 'AMD' module target).
   */
  outFile?: string;

  /**
   * allowJs: Tells the compiler to allow and compile standard JavaScript (.js) files.
   */
  allowJs?: boolean;

  /**
   * checkJs: Tells the compiler to run type-checking on JavaScript files (usually paired with allowJs).
   */
  checkJs?: boolean;

  /**
   * sourceMap: Tells the compiler to generate source maps (.js.map files) for debugging.
   */
  sourceMap?: boolean;

  /**
   * noEmit: Tells the compiler to perform type checking but NOT emit any output files.
   * Often used when build tools like Vite handle file bundling and TS only does type-checking.
   */
  noEmit?: boolean;

  /**
   * noEmitOnError: Tells the compiler not to emit output files if any compilation errors occur.
   */
  noEmitOnError?: boolean;

  /**
   * strict: Enables a broad suite of strict typechecking options (e.g. noImplicitAny, strictNullChecks).
   */
  strict?: boolean;

  /**
   * noImplicitAny: Raises errors on expressions and declarations with an implied 'any' type.
   */
  noImplicitAny?: boolean;

  /**
   * strictNullChecks: Enforces strict null and undefined checking (disallows assigning null to other types).
   */
  strictNullChecks?: boolean;

  /**
   * noUnusedLocals: Detects and raises compiler warnings/errors on unused local variables.
   */
  noUnusedLocals?: boolean;

  /**
   * noUnusedParameters: Detects and raises compiler warnings/errors on unused function parameters.
   */
  noUnusedParameters?: boolean;

  /**
   * noFallthroughCasesInSwitch: Checks switch case blocks, ensuring they end with a break, return, or throw.
   */
  noFallthroughCasesInSwitch?: boolean;

  /**
   * disableReferencedProjectLoad: Disables automatic loading of referenced projects to save editor memory.
   * Projects are instead loaded dynamically as files are opened in the IDE.
   */
  disableReferencedProjectLoad?: boolean;
}

/**
 * Example compiled settings representing a typical project configuration.
 */
export const exampleConfig: { compilerOptions: StudyCompilerOptions } = {
  compilerOptions: {
    target: "esnext",
    lib: ["dom", "esnext"],
    jsx: "react-jsx",
    module: "nodenext",
    rootDir: "./src",
    outDir: "./dist",
    allowJs: true,
    checkJs: true,
    sourceMap: true,
    noEmit: false,
    noEmitOnError: true,
    strict: true,
    noImplicitAny: true,
    strictNullChecks: true,
    noUnusedLocals: true,
    noUnusedParameters: true,
    noFallthroughCasesInSwitch: true,
    disableReferencedProjectLoad: false,
  },
};

// ============================================================================
// 2. COMPILER CLI EXECUTION & MODES
// ============================================================================

/**
 * How to run the TypeScript Compiler:
 *
 * A. Individual File Execution:
 *    Command: `tsc filename.ts`
 *    - Compiles a single file manually.
 *    - NOTE: This completely ignores local `tsconfig.json` configurations.
 *
 * B. Project-wide Execution (Preferred):
 *    Command: `tsc`
 *    - Scans the directory for `tsconfig.json` and compiles all typescript files in the project boundaries.
 *
 * C. Watch Mode (Development):
 *    Command: `tsc --watch` or `tsc -w`
 *    - Compiles files and remains active to listen for file saves, instantly recompiling changed modules.
 *
 * Note: When working with tools like Vite, default configurations are often generated for you automatically.
 */

// ============================================================================
// 3. TYPESCRIPT TYPE PACKAGES (@types/*)
// ============================================================================

/**
 * Why we install type definitions (e.g. `@types/node`):
 *
 * 1. Type Compatibility:
 *    Provides TypeScript with type definitions for libraries written in JavaScript.
 *    Without @types libraries, TypeScript would treat imported symbols as 'any'.
 *
 * 2. Developer Experience:
 *    Enables IDE autocompletion, inline hover documentation, and quick-fix recommendations.
 *
 * 3. Resolving Errors:
 *    When importing core Node libraries or other JavaScript libraries (like `fs`),
 *    TypeScript requires their types. Installing `@types/node` eliminates compiler errors.
 *
 * Installation command (as devDependency):
 * `npm install @types/node --save-dev`
 */

// Example:
// import fs from "fs"; // This import would throw compile errors unless @types/node is installed.
