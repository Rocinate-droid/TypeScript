const mainUserName = 'Max';

// JavaScript Runtime Template Literal: evaluates to a string value at runtime.
const greeting = `Hi there. ${mainUserName}`; 

// ============================================================================
// 1. Template Literal Types (Type-Level Combinatorics)
// ============================================================================
type ReadPermissions = 'no-read' | 'read';
type WritePermissions = 'no-write' | 'write';

// TypeScript combines the union types combinatorially.
// This resolves to a union of 4 literal types:
// 'no-read-no-write' | 'no-read-write' | 'read-no-write' | 'read-write'
type FilePermissions = `${ReadPermissions}-${WritePermissions}`;

type DataFile = {
    data: string;
    permissions: FilePermissions;
}

// ============================================================================
// 2. Dynamic Key Generation (Event Names)
// ============================================================================
// This resolves to: "dataChanged" | "permissionsChanged"
type DataFileEventNames = `${keyof DataFile}Changed`;

// ============================================================================
// 3. Key Remapping in Mapped Types (Highly useful for frameworks)
// ============================================================================
// We use the 'as' clause in a mapped type to transform the key name using 
// a template literal type.
type DataFileEvents = {
    [K in keyof DataFile as `${K & string}Changed`]: (newValue: DataFile[K]) => void;
}

// Example instantiation showing how TypeScript enforces the shape:
const eventHandlers: DataFileEvents = {
    dataChanged: (newVal) => console.log("New data:", newVal), // newVal is inferred as string
    permissionsChanged: (newPerm) => console.log("New permissions:", newPerm) // newPerm is inferred as FilePermissions
};


// ============================================================================
// REAL-WORLD QA & TESTING USE CASES: Why is this helpful?
// ============================================================================
//
// 1. Type-Safe Locators / Selectors (E2E Testing in Playwright/Cypress):
//    Ensure tests use data-testids conforming to the app's rules:
//
//    type TestComponent = 'login-btn' | 'signup-btn' | 'email-input';
//    type QASelector = `data-testid-${TestComponent}`; // e.g. "data-testid-login-btn"
//
//    function clickElement(selector: QASelector) { ... }
//    clickElement('data-testid-login-btn'); // Valid
//    // clickElement('data-testid-profile-btn'); // Error: prevents typo-ed selectors in tests!
//
// 2. Type-Safe Route / API Endpoint Testing:
//    Validating dynamic paths in API request tests:
//
//    type HttpMethod = 'GET' | 'POST' | 'DELETE';
//    type ApiEndpoint = `/api/v1/${'users' | 'settings'}/${string}`;
//
//    function triggerTestRequest(method: HttpMethod, url: ApiEndpoint) { ... }
//    triggerTestRequest('GET', '/api/v1/users/123-abc'); // Valid
//    // triggerTestRequest('GET', '/api/v2/users'); // Error: API endpoint format incorrect
//
// 3. Auto-Generating Event Spies:
//    Automatically derive an interface of test Spies/Mocks for event callback validation:
//
//    type ComponentEvents<T> = {
//        [K in keyof T as `on${Capitalize<K & string>}Change`]: jest.Mock;
//    };