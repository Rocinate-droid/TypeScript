type AppUser = {
    name: string,
    age: number,
    permissions: {
        id: string;
        title: string;
        description: string;
    }[];
};

// ============================================================================
// 1. Indexed Access Types: AppUser['permissions']
// ============================================================================
// Similar to how we access values in JavaScript objects using square brackets,
// TypeScript lets us query the type of a specific property in another type.
// Note: You must use string literal types (bracket notation). Dot notation (AppUser.permissions) is invalid.
type Perms = AppUser['permissions']; // Extracted Type: { id: string; title: string; description: string; }[]

// ============================================================================
// 2. Element Access of Arrays: Perms[number]
// ============================================================================
// Since 'Perms' is an array type, we can use the 'number' type as the index.
// This extracts the type of a SINGLE element inside that array.
type Perm = Perms[number]; // Extracted Type: { id: string; title: string; description: string; }

// ============================================================================
// REAL-WORLD USE CASES: Why is this helpful?
// ============================================================================
//
// 1. Single Source of Truth & Schema Synchronicity:
//    When importing large, auto-generated type schemas (e.g., from GraphQL, OpenAPI, or Prisma DB models),
//    you may need the type of a nested property. Instead of manually copying it into a new interface
//    (which would break if the schema changes), you extract it dynamically using Indexed Access.
//    If the API adds a "createdAt" field to 'permissions', 'Perm' will automatically receive it!
//
// 2. Typing Component Props / Callback Functions:
//    If you are writing a React component to render a single permission:
//    function PermissionItem({ data }: { data: AppUser['permissions'][number] }) { ... }
//    This guarantees that the component always expects exactly the data type stored in the user object.