/**
 * SECTION 10 HOMEWORK ASSIGNMENTS: DERIVING TYPES FROM TYPES
 * 
 * Instructions:
 * - Read each exercise carefully.
 * - Replace the `any` or placeholder types with your own type definitions to satisfy the requirements.
 * - Do NOT modify the type tests (starting with `Expect<Equal<...>>`).
 * - When your implementations are correct, the file should compile without any TypeScript errors.
 */

// ============================================================================
// --- Type-Level Testing Utilities (Do not modify these) ---
// ============================================================================
type Expect<T extends true> = T;
type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;


// ============================================================================
// EXERCISE 1: Keyof & Typeof Combo (Basic)
// ============================================================================
// 1. Extract the type of the runtime object `appConfig` as `AppConfig`.
// 2. Extract the keys of `AppConfig` as a union of literal types `ConfigKeys`.
// 3. Complete the function signature of `updateConfigKey` such that it only
//    accepts valid keys, and the `value` parameter is strictly typed to match
//    the type of the selected key.

const appConfig = {
  apiEndpoint: "https://api.example.com",
  timeoutMs: 5000,
  debugMode: true,
};

// TODO: Define these types
type AppConfig = typeof appConfig;
type ConfigKeys = keyof AppConfig;

// TODO: Fully type the key and value parameters in this function
function updateConfigKey<K extends ConfigKeys>(key: K, value: AppConfig[K]): void {
  // Mock implementation
  (appConfig as any)[key] = value;
}

// --- Verification Tests ---
type Test1_AppConfig = Expect<Equal<AppConfig, typeof appConfig>>;
type Test1_ConfigKeys = Expect<Equal<ConfigKeys, "apiEndpoint" | "timeoutMs" | "debugMode">>;

// These calls should compile successfully:
updateConfigKey("apiEndpoint", "https://api.staging.com");
updateConfigKey("timeoutMs", 3000);
updateConfigKey("debugMode", false);

// @ts-expect-error - "timeoutMs" should not accept a string
updateConfigKey("timeoutMs", "1000");
// @ts-expect-error - "invalidKey" is not a key of appConfig
updateConfigKey("invalidKey", true);


// ============================================================================
// EXERCISE 2: Deep Indexed Access & Array Unwrapping (Intermediate)
// ============================================================================
// Given the nested type `APIResponse` below, extract:
// 1. A single `User` object type as `UserType`.
// 2. A single `Post` object type as `PostType`.
// 3. A single `tag` type as `TagType` (which should resolve to `string`).
// Note: Do not rewrite the interfaces. Derive them using Indexed Access!

export type APIResponse = {
  status: "success" | "error";
  data: {
    users: {
      id: number;
      profile: {
        username: string;
        avatarUrl: string;
      };
      posts: {
        postId: string;
        title: string;
        tags: string[];
      }[];
    }[];
  };
};

// TODO: Derive these types using Indexed Access
export type UserType = APIResponse['data']['users'][number];
export type PostType = UserType['posts'][number];
export type TagType = PostType['tags'][number];

// --- Verification Tests ---
type ExpectedUserType = {
  id: number;
  profile: {
    username: string;
    avatarUrl: string;
  };
  posts: {
    postId: string;
    title: string;
    tags: string[];
  }[];
};

type ExpectedPostType = {
  postId: string;
  title: string;
  tags: string[];
};

type Test2_User = Expect<Equal<UserType, ExpectedUserType>>;
type Test2_Post = Expect<Equal<PostType, ExpectedPostType>>;
type Test2_Tag = Expect<Equal<TagType, string>>;


// ============================================================================
// EXERCISE 3: Mapped Type Modifiers (Intermediate)
// ============================================================================
// Create a generic utility type `MakeMutableAndRequired<T>` that:
// 1. Removes the `readonly` modifier from all properties of `T`.
// 2. Removes optionality (`?`), making all properties of `T` required.
// Hint: Use `-readonly` and `-?` modifiers in your mapped type definition.

type ReadonlyUserPrefs = {
  readonly theme?: "light" | "dark";
  readonly fontSize?: number;
  readonly notificationsEnabled?: boolean;
};

export type MakeMutableAndRequired<T> = {
  -readonly [key in keyof T]-?: T[key];
};

// --- Verification Tests ---
type MutablePrefs = MakeMutableAndRequired<ReadonlyUserPrefs>;

type ExpectedMutablePrefs = {
  theme: "light" | "dark";
  fontSize: number;
  notificationsEnabled: boolean;
};

type Test3_Mutable = Expect<Equal<MutablePrefs, ExpectedMutablePrefs>>;


