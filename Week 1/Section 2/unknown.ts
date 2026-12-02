// `unknown` is TypeScript's safe alternative to `any`.
// It allows any value to be passed, but forces us to check/narrow the type before using it.
function process(val: unknown) {
    // TYPE GUARD / NARROWING:
    // We must step-by-step verify the shape of `val` before calling `val.log()` safely:
    if (
        typeof val === "object" &&     // 1. Check if `val` is an object (note: typeof null is also "object")
        !!val &&                       // 2. Truthiness check: ensures `val` is not `null` (!!null evaluates to false)
        "log" in val &&                // 3. Property check: verifies that the 'log' key exists in `val`
        typeof val.log === "function"  // 4. Method check: verifies that `val.log` is actually a callable function
    ) {
        // After all checks pass, TypeScript knows `val.log` is a valid method and allows calling it safely!
        val.log();
    }
}


