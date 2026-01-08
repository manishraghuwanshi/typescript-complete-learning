// 📌 mapped type : is a type that creates a new type by iterating over the keys of another type and transforming each property in a uniform way
// Before mapped types, imagine this:

type User = {
  id: number
  name: string
  email: string
}


// Now you want:

// a version where all properties are optional

// or readonly

// or only some keys

// or change value types

// Without mapped types → manual duplication ❌


// suppose we have this object
type Human = {
  // ─────────────────────
  // Personal details
  // ─────────────────────
  name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;

  // ─────────────────────
  // Contact details
  // ─────────────────────
  phone: number;
  email: string;
  website: string;

  // ─────────────────────
  // Address details
  // ─────────────────────
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;

  // ─────────────────────
  // Social accounts
  // ─────────────────────
  facebook: string;
  twitter: string;
  instagram: string;
  linkedin: string;
  github: string;
  youtube: string;
  pinterest: string;
  reddit: string;
  snapchat: string;
  tiktok: string;

  // ─────────────────────
  // Education details
  // ─────────────────────
  education: string;
  degree: string;
  major: string;
  minor: string;
  graduationYear: number;
  graduationMonth: number;
  graduationDay: number;

  // ─────────────────────
  // Profession / company
  // ─────────────────────
  profession: string;
  job: string;
  company: string;
  salary: number;
  experience: number;
};

// problem with this object
// 1. a version where some property optional and some required
// 2. or readonly
// 3. or readonly and optional
// 4. so on ...

// group keys by sementic category
type PersonalKeys = "name" | "age" | "gender" | "height" | "weight";

type ContactKeys = "phone" | "email" | "website";

type SocialKeys = "instagram" | "facebook" | "twitter" | "linkedin" | "github";

type ProfessionalKeys =
  | "profession"
  | "job"
  | "company"
  | "salary"
  | "experience";

type EducationKeys = "degree" | "major" | "graduationYear";

// ⭐ solution
// suppose we want to create a professional profile then
type ProfessionalProfileKeys =
  | ProfessionalKeys
  | ContactKeys
  | EducationKeys;
// custom pick using a mapped type
type PickByKeys<T, K extends keyof T> = {
  [P in K]: T[P];
};
type ProfessionalProfile = PickByKeys<Human, ProfessionalProfileKeys>;
//type ProfessionalProfile = Pick<Human, ProfessionalKeys | ContactKeys | EducationKeys>; // utility type

// Mapped type syntax
type mappedType<T> = {
  [K in keyof T] : T[K];
}

/**
Break it down:
  keyof T :	Union of property names
  K in keyof T	: Loop variable
  [K]	: Property name
  T[K]	: Property value type

 */
// ⭐ 1. make properties optional 
type Partial<T> = {
    [K in keyof T]? : T[K];
}
type PartialUser = Partial<User>
/*
Result: 
    {
      id?: number
      name?: string
      email?: string
    }

*/
// using partial
const user : User = { // all required with User5 
    id: 1,
    name: "manish",
    email: "manish@manish.com"
}
// now with partial
const user2 : PartialUser = {
    id: 1,
    name : "manish raghuwanshi"
    // as all properties are optional, no need to add email or any of above too
}
console.log("direct object: ", user);
console.log("direct object: ", user2);

// ⭐ 2. readonly
type ReadOnlyProp<T> = {
    readonly [K in keyof T] : T[K];
}

/*
TS modifiers : 
    ?	: add optional
    -?	: remove optional
    readonly	: add readonly
    -readonly	: remove readonly
*/

//⭐ 3. transforming value types : mape type are not limited to copying T[K]
type Booleanify<T> = {
    [K in keyof T] : boolean // same can be done in any type
}
//ie
type BooleanifiedUser = Booleanify<User>
const user3 : BooleanifiedUser = {
    //id: 1, // error if not : true/false
    id: false,
    name: true,
    email: true
}
//⭐ conditional logic inside mapped types
type Nullable <T> = {
    [K in keyof T] : T[K] | null;
}
//or conditional per property 
type StringToNumber<T> = {
    [K in keyof T] : T[K] extends string ? number : T[K]; // if the proptery's type is assignable to string, replace it with number
}

//⭐ Key remapping (as) -- vimportant
type RenameKeys<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: T[K]
}
type RenamedUserKeys = RenameKeys<User>
const RenamedUser : RenamedUserKeys = {
    getId: 2,
    getName: "manish",
    getEmail: "manish1@manish.com"
}
//⭐ filtering properties using never
type pickByType<T, V> = {
    [K in keyof T as T[K] extends V ? K : never  ] : T[K]
}
type OnlyStrings = PickByType<User, string>

// Result:

// {
//   name: string
//   email: string
// }

//⭐ mapping union
type Keys = "a" | "b" | "c";
type obj = {
    [K in Keys] : number
}

// ⭐mapped type vs index signature
type A = {
    [key: string] : number // index signature
}
type B = {
    [key in "a" | "b" | "c"] : number // mapped type
}
// so, index signature have unkown keys and loose type but mapped type has known finite keys and strict

//⭐ mapped + infer ( advanced)
type unWrap<T> = {
    [K in keyof T] : T[K] extends Promise<infer R> ? R : T[K]
}
type Result = unWrap<{
    a: Promise <number>;
    b: string;
    c: number;
}>
/*

What it says (plain English)

    For each property in T:

        if the property type is Promise<something>
        → extract (infer) the inner type

        otherwise
        → keep the type as-is

*/
// result : 
/*
type Result = {
  a: number;
  b: string;
  c: number;
}

*/
//

/*
1️⃣5️⃣ Real-world patterns (VERY common)
    ✔ DTO → Entity
    ✔ Form state
    ✔ API response shaping
    ✔ Feature flags
    ✔ Permission systems
    ✔ React props transformations
*/
/*
1️⃣6️⃣ Common mistakes (interview traps)

    ❌ Thinking mapped types work on values
    ✔ They work on types only

    ❌ Forgetting as never removes keys
    ❌ Confusing keyof with runtime keys

*/
/*
1️⃣7️⃣ Final mental model (remember this)

    Mapped Types =

        keyof → get keys

        in → loop

        as → rename / filter keys

        extends → conditional logic

        never → remove keys
*/

// built-in mapped type
/*

Partial<T>

Required<T>

Readonly<T>

Pick<T, K>

Record<K, T>

Omit<T, K> (indirectly mapped via Pick)

✅ These are the only built-in mapped types provided by TypeScript.

Everything else in the Utility Types list (Exclude, Extract, NonNullable, ReturnType, etc.) is NOT a mapped type.

*/

/*
❌ Utility Types that are NOT mapped types
    Type	                           Reason
    Exclude	Union                   conditional
    Extract	Union                   conditional
    NonNullable	                    Conditional
    Awaited	                        Conditional + recursion
    ReturnType	                    infer
    Parameters	                    infer
    InstanceType	                infer
*/

/*
7️⃣ Interview-grade takeaway (remember this)

Mapped Types work on OBJECT SHAPES
Conditional Types work on UNIONS
*/


//📌 type inference

/*
Type inference: Automatic type detection from assigned values
Contextual typing: Types inferred from surrounding context
Best common type: Algorithm for finding a compatible type
Widening/Narrowing: Types expand or get constrained by usage
When it happens: variable init, returns, default params, callbacks, literals
*/

//📌 typescript namespace
/*
1️⃣ What is a namespace?

A namespace is a TypeScript-only construct used to:

Group related variables, functions, classes, interfaces, types

Avoid global name collisions

Create a logical scope without files or modules
*/
namespace A {
  export const x = 10
}
// namespace  = runtime object, also provide type scoping
// export inside namespace
// everything inside namespace is private by default 
namespace MyNS {
  const secret = 123        // ❌ not accessible
  export const visible = 456 // ✅ accessible
}

// nested namespace
namespace App {
  export namespace Auth {
    export function login() {}
  }
}
// Note: While namespaces are still fully supported in TypeScript, modern applications typically use ES modules (import/export) for better modularity and tree-shaking support.
// usage : App.Auth.login()
// there are many more common patterns and topics under namespace 
// but since we don't usually use it im going to stop for it right now

// 📌 index signature : already discussed
type Obj = {
  [key: string]: number
}
// this object can have any number of properties and all of them follow key-value pattern
/*
Key Concepts
    Dynamic Property Access: Handle objects with arbitrary property names
    Type Safety: Ensure consistent value types across dynamic properties
    Flexible Data Structures: Model dictionaries, maps, and other dynamic data
    Runtime Safety: Catch type-related errors at compile time
*/

// TS declaration merging
// what is it : is a powerfull TS feature that allows us to combine multiple declarations with the same name into a single definition
/*
Key Benefits
    Progressive Enhancement: Build types incrementally across multiple declarations
    Extensibility: Add new members to existing types without modifying original definitions
    Organization: Split large type definitions into logical groupings
    Compatibility: Extend third-party type definitions when needed

Common Use Cases
    Extending built-in types and third-party library types
    Adding type information for JavaScript libraries
    Organizing large interfaces across multiple files
    Creating fluent APIs with method chaining
    Implementing the module augmentation pattern
*/
// example : interface merging, funtion overloads, namespace merging, class merging, Enum merging, Module Augmentation

// 📌 TS decorators 
// Decorators are a powerful TypeScript feature that allow you to add metadata and modify classes and their members at design time.
// They are widely used in frameworks like Angular and NestJS for dependency injection, routing, and more.
// we need to enable decorator in TS (config file)
// decorator start with "@"
/*
Key differences (clear table)
Feature	                   Comment	            Decorator
Executed?	              ❌ No	                ✅ Yes
Affects code?	          ❌ No	                ✅ Yes
Removed by compiler?	  ✅ Yes                	❌ No
Runtime impact?	          ❌ No	                ✅ Yes
Purpose	                  Documentation	    Behavior / metadata
*/


// 📌 TS in JS projects (JSDoc)
/*
JSDoc with TypeScript allows you to add type checking to JavaScript files without converting them to .ts.

This is perfect for gradual migration or when you want type safety in JavaScript projects.

Getting Started
To enable TypeScript checking in JavaScript files, you need to:

Create a tsconfig.json file (if you don't have one)
Enable checkJs or use // @ts-check in individual files
*/
// TypeScript can be incrementally adopted in JavaScript projects using allowJs, checkJs, and JSDoc, with limitations mainly around advanced type features that require .ts files.

/*
What JSDoc gives you

✔️ Type checking
✔️ IntelliSense
✔️ Refactoring safety

What it does NOT give you

❌ Generics
❌ Mapped types
❌ Conditional types
❌ infer
❌ keyof
❌ Utility types like Pick, Omit
*/
// TypeScript supports incremental adoption by type-checking JavaScript files using allowJs and checkJs, and by allowing JSDoc-based typing. However, advanced compile-time features such as generics, mapped types, and conditional types require .ts files because they use TypeScript-only syntax.
// 📌 note: migration:  for full project migration, we need a proper strategy 

// 📌 TS async propgraming
// learning path : sync → async → Promises → async/await → typing → advanced patterns → real-world pitfalls.
// synchronous (blocking), waits for the previous task to complete, each task blocks the next task until it finishes
// asynchronous (non-blocking), doesn't wait for the previous task to complete, each task runs in parallel with the next task, A task can start now and finish later, wihout blocking the rest of the program
// why we need async programming : because many operations are slow, ie API calls, file I/O, etc.
/*
Many operations are slow:

Operation	Reason
API calls	Network latency
File I/O	Disk access
DB queries	Network + processing
Timers	    Waiting
User input	Unknown time
*/

// so, async handles HTTP requests, file I/O, Timers, DB calls, etc
// callback-bases async : old and problematic because callback hell, error handling is messy, hard to compose
// modern : promise
function getData() : Promise<number>{ // Promise<T> means eventually T
    return Promise.resolve(10);
}
/*
Key Points:

Promise<T> - Generic type where T is the type of the resolved value
Promise<void> - For Promises that don't return a value
Promise<never> - For Promises that never resolve (rare)
*/
/*

Promise States and Type Flow
Promise State Flow:
pending → fulfilled (with value: T) // Success case
pending → rejected (with reason: any) // Error case
TypeScript tracks these states through the type system, ensuring you handle both success and error cases properly.
*/
// async / await (Vimportant)
async function getData2() {
    return 10;
}
// equivalet to : 
/*
function getData(): Promise<number> {
  return Promise.resolve(10)
}

*/
// all async functions in TS return a Promise
// await
async function main(){
    const data = await getData(); //or const data = await getData2();
    console.log(data);
    
}
//rules : 1. await works only inside async functions, 2. It unwraps Promise<T> -> T
// error handling in async/await
async function fetchData() {
    try{
        const res = await fetch("/api/user");
        const data = await res.json()
        return data;

    }catch(err){
        throw new Error("failed to fetch data");
    }
}
// paralled vs sequential async (vimportant)
// sequential (slow)
const data1 = await getData()
const data2 = await getData2()
//parallel (fast)
const [data3, data4] = await Promise.all([getData(), getData2()]) // it always add promise to each parameters/values so we don't need to add explicitly
/*
Warning: When using Promise.all with an array of promises that have different types, TypeScript will infer the result type as an array of the union of all possible types.

For more precise typing, you may need to use type assertions or define the expected structure.


*/
// in promise.all we don't explicitely need to use promise for every entry, its all handled by js internally

/*

9️⃣ Promise combinators (ADVANCED CORE)

✔ Promise.all
Promise.all([p1, p2])


// Fails fast
// Returns Promise<[T1, T2]>

✔ Promise.allSettled
Promise.allSettled([p1, p2])

// Never rejects
// Returns status objects

✔ Promise.race
Promise.race([p1, p2])

✔ Promise.any
Promise.any([p1, p2])

// First fulfilled promise
*/
 interface Data {
    id: number;
    name: string;
    email: string;
}


// async arrow function
const load = async () : Promise<Data> => { // data is type name, ts auto infers the type so, without it TS do this : Promise<any> ; // so now is the real problem becuase any silently disables the type checking
    const res = await fetch("/api/user");
    return res.json();
}
// await does NOT block the thread (myth/bust) : yes, it only pauses the current async function and frees the event loop
// async and generic
async function  fetchJson<T>(url:string): Promise<T> {
  const res = await fetch(url);
  return res.json();
  
}
// usage : const user = await fetchJson<User>("/user")

// error typing (advance)
try{
   await fetchData()
}catch(e: unknown){
  if(e instanceof Error){
    console.log(e.message);
    
  }
}
// catch is unknown in strict mode

// async iterator (for await...of)
async function* stream() {
  yield 1, 
  yield 2
}
for await(const x of stream()){
  console.log(x);
  
}

/*
Error Handling in Async Code
TypeScript provides powerful tools for type-safe error handling in asynchronous code.

Let's explore different patterns and best practices.

Error Handling Strategies
Try/Catch Blocks: For handling errors in async/await
Error Boundaries: For React components
Result Types: Functional approach with success/failure
Error Subclassing: For domain-specific errors

*/
// Custom Error Classes
/*
// Base error class for our application
class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace?.(this, this.constructor);
  }
}

// Specific error types
class NetworkError extends AppError {
  constructor(message: string, details?: unknown) {
    super(message, 'NETWORK_ERROR', details);
  }
}

class ValidationError extends AppError {
  constructor(
    public readonly field: string,
    message: string
  ) {
    super(message, 'VALIDATION_ERROR', { field });
  }
}

class NotFoundError extends AppError {
  constructor(resource: string, id: string | number) {
    super(
      `${resource} with ID ${id} not found`,
      'NOT_FOUND',
      { resource, id }
    );
  }
}

// Usage example
async function fetchUserData(userId: string): Promise<{ id: string; name: string }> {
  try {
    // Simulate API call
    const response = await fetch(`/api/users/${userId}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new NotFoundError('User', userId);
       } else if (response.status >= 500) {
        throw new NetworkError('Server error', { status: response.status });
       } else {
        throw new Error(`HTTP error! status: ${response.status}`);
       }
    }
    
    const data = await response.json();
    
    // Validate response data
    if (!data.name) {
      throw new ValidationError('name', 'Name is required');
    }
    
    return data;
  } catch (error) {
    if (error instanceof AppError) {
      // Already one of our custom errors
      throw error;
    }
    // Wrap unexpected errors
    throw new AppError(
      'Failed to fetch user data',
      'UNEXPECTED_ERROR',
      { cause: error }
    );
  }
}

// Error handling in the application
async function displayUserProfile(userId: string) {
  try {
    const user = await fetchUserData(userId);
    console.log('User profile:', user);
  } catch (error) {
    if (error instanceof NetworkError) {
      console.error('Network issue:', error.message);
      // Show retry UI
    } else if (error instanceof ValidationError) {
      console.error('Validation failed:', error.message);
      // Highlight the invalid field
    } else if (error instanceof NotFoundError) {
      console.error('Not found:', error.message);
      // Show 404 page
    } else {
      console.error('Unexpected error:', error);
      // Show generic error message
    }
  }
}

// Execute with example data
displayUserProfile('123');
*/

// 📌 TypeScript best practices
// ⭐ project configuration
// Always enable strict mode in your tsconfig.json for maximum type safety:
//Enable Strict Checks : Consider enabling these additional strict checks for better code quality:

/*

{
  "compilerOptions": {
    // Additional strict checks 
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictBindCallApply": true,
    "strictPropertyInitialization": true,
    "noImplicitThis": true,
    "alwaysStrict": true
  }
}
*/
// ⭐ type system best practices
//Use Type Inference Where Possible
//Precise Type Annotations : Be explicit with types for public APIs and function parameters:
// Interfaces vs. Type Aliases : Know when to use interface vs type:
// Avoid any Type: Prefer more specific types over any
// ⭐code organization:  
//Module Organization : Organize code into logical modules with clear responsibilities:
// File Naming Conventions : Follow consistent file naming patterns
/*
⭐Best Practices
Document your types and interfaces.
Prefer composition over inheritance for types.
Keep tsconfig.json strict and up-to-date.
Refactor code to use more specific types as the codebase evolves.
*/
// ⭐ functions and methods
// Function Parameters and Return Types : Write clear and type-safe functions with proper parameter and return types:
// Avoid Function Overuse : Be mindful of function complexity and responsibilities:
// ⭐ Async/Await patterns
//Proper Async/Await Usage : Handle asynchronous operations effectively with proper error handling
//Avoid Nested Async/Await : Flatten your async/await code to avoid callback hell:
// ⭐ testing and quality
// Writing Testable Code : Design your code with testability in mind by using dependency injection and pure functions:
// Type Testing : Test your types to ensure they work as expected using type assertions and utilities:

//⭐Performance Considerations
// Type-Only Imports and Exports : Use type-only imports and exports to reduce bundle size and improve tree-shaking: Meaning : “This import is used only for type checking. Remove it completely from the emitted JavaScript.” export : Meaning: “This export exists only at compile time.”
// Avoid Excessive Type Complexity : Be mindful of complex types that can impact compilation time:
// se const Assertions(as const) for Literal Types : Improve type inference and performance with const assertions:

// ⭐common Mistakes to avoid
//Overusing the any Type : Avoid using `any` as it defeats TypeScript's type checking:
// Not Using Strict Mode : Always enable strict mode in your `tsconfig.json`:
// Ignoring Type Inference : Let TypeScript infer types when possible:
// Not Using Type Guards : Use type guards to narrow types safely:
// Not Handling null and undefined : Always handle potential `null` or `undefined` values:


// 📌 Additional knowledge 
// javascript is single threaded but it deals with async tasks (but should not as it use a single thread)
//Async JS works by pausing execution, delegating work to the environment, and resuming via the event loop — not by running code in parallel.
// event loop : (the traffic controller) scheduler that decides what runs next
// call stack : the only place JS executes, if something is on the stack -> it runs, if stack is busy -> nothing else runs
// detailed version is in the doc (TypeScript) 