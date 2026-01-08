// additional/advanced typescript types and features
// ⭐ Advanced Types in TypeScript

import { useState } from "react";

// any : can hold any value of any type (all js primitive)
function identity1(value: any) {
  return value;
}
/*
problem with any : 
  loses type safety 
  caller get any 
*/
/*
Solution with generic: 
  type safe
  preserves the input type
*/
// note : any disables the type system, while generic uses the type system
// ⭐ Generic type
function identity<T>(value: T): T {
  return value;
}
const name = identity<string>("manish raghuwanshi");
console.log("name : ", name);
const age = identity<number>(25);
console.log("age: ", age);
const name1 = identity("manish raghuwanshi"); // auto infer
console.log("type of generic : ", typeof name1);

/*
any : allow every type at writing / calling time 
generic: allow unknown type at write time but type is known at call time

Generics can represent any TypeScript type—primitive, object, union, function, utility type, interface, class, or even conditional types, and all other remaining 
but most commonly they used in fucntion and react hook (like usestate or any hook)
*/
// generic constraints (extends) : limit what types are allowed
function lengthOf<T extends { length: number }>(value: T): number {
  return value.length;
} // {length : number} : meaning : Any value that has a property called length, and that property is a number.
lengthOf("hello"); // OK
lengthOf([1, 2]); // OK
//lengthOf(10);      // ❌

// mutiple type parameters
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  // keyof is TS keyword, it will
  return obj[key];
} // in generic extends means xyz is contrained to this set of types (here)

/**
one-liner list of Generic Type concepts in TypeScript:

    Generic types use type parameters (<T>) as placeholders for real types

    Generic functions preserve the input type in the output

    Multiple generics allow relationships between different types

    Generic constraints (extends) restrict allowed types

    keyof with generics ensures safe property access

    Generic interfaces define reusable, type-safe data shapes

    Generic type aliases model flexible result patterns

    Generic classes store type-safe values

    Default generic types provide fallback types

    Type inference lets TypeScript infer generic parameters automatically

    Generics preserve type information unlike any

    Generics are erased at runtime (compile-time only)

    Built-in utility types are generic abstractions

    Generics enable strongly typed React hooks and components

    Generics should be used when type identity must be preserved
 * 
 */

/**
1️⃣7️⃣ Interview-ready definition

    “Generics allow writing reusable, type-safe code by parameterizing types and preserving type information across function calls, classes, and interfaces.”

1️⃣8️⃣ Mental model 🧠

    <T> = type variable

    extends = constraint

    Inference > explicit

    Generics preserve type identity

    Generics are erased at runtime
 */

// ⭐ Utility Types: are built-in generic helpers that let you transform existing types instead of rewriting them.
//These are type-level only (zero runtime cost) and heavily used in React, APIs, forms, and libraries

//creating interface variable first
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  address?: string;
}

// 1️⃣ Property Transformation Utilities

// 1. Partial: All properties optional
type PartialUser = Partial<User>;
//Equivalent to : {id?: number; name?: string; ...} // use case: update forms, patch apis, react state updates

// 2. Required: All properties required
type RequiredUser = Required<User>;
//Equivalent to : {id: number; name: string; ...} // use case: validate data, after form submission

// 3. Readonly : prevents mutation
type ReadonlyUser = Readonly<User>;
// user.name = "x"; // ❌ // use case: props, immutable state

//🔹 Pick<T, K>

//Select specific properties

type UserPreview = Pick<User, "id" | "name">;
/*
Use case

DTOs

Component props

API responses
*/
//🔹 Omit<T, K>

//Remove specific properties

type UserWithoutId = Omit<User, "id">;
/*
Use case

Create payloads

Hide sensitive fields
*/
//2️⃣ Type Composition Utilities
//🔹 Record<K, T>
// syntax: Record<Keys, Type>
// Keys: the tpe of key (usually a union of string literals)
// Type: the type of values for all properties

//Create an object type with fixed keys

type Roles = "admin" | "user";

type Permissions = Record<Roles, boolean>;

// { admin: boolean; user: boolean }
/*
Use case

Config maps

Feature flags
*/
//3️⃣ Union & Logic Utilities
//🔹 Exclude<T, U>

//Remove types from a union

type Status = "success" | "error" | "loading";

type Done = Exclude<Status, "loading">;

// "success" | "error"

//🔹 Extract<T, U>

//Keep only matching union members

type Errors = Extract<Status, "error" | "loading">;
// "error" | "loading"

//🔹 NonNullable<T>

//Remove null and undefined

type Clean = NonNullable<string | null | undefined>;
// string

//4️⃣ Function-Related Utilities
//🔹 Parameters<T>

//Extract function parameters

function login(email: string, password: string) {}

type Args = Parameters<typeof login>;
// [string, string]

//🔹 ReturnType<T>

//Extract return type

type Result = ReturnType<typeof login>;
// void

//🔹 ConstructorParameters<T>
class User {
  constructor(id: number, name: string) {}
}

type UserArgs = ConstructorParameters<typeof User>;
// [number, string]

//🔹 InstanceType<T>
type UserInstance = InstanceType<typeof User>;

//5️⃣ Async & Promise Utilities
//🔹 Awaited<T>

//Unwraps a Promise

type Data = Awaited<Promise<string>>;
// string
/*
Use case:

async functions

Fetch helpers
*/
//6️⃣ Index & Object Utilities
//🔹 keyof
type Keys = keyof User;
// "id" | "name"

//🔹 Indexed Access
type NameType = User["name"];
// string

//7️⃣ Conditional & Advanced Utilities
//🔹 ThisParameterType<T>
function fn(this: { x: number }) {}

type ThisType = ThisParameterType<typeof fn>;
type FnWithoutThis = OmitThisParameter<typeof fn>;

// 🔹 OmitThisParameter<T>

// Removes this from function signature.

// 8️⃣ Built using Utility Types (Internals)

// Example: how Partial<T> works internally

type Partial<T> = {
  [K in keyof T]?: T[K];
};

/*
This uses:

keyof

Mapped types

Indexed access
*/
// 9️⃣ Utility Types in React (REAL USAGE)
// Props reuse
type ButtonProps1 = {
  onClick: () => void;
  disabled: boolean;
};

type IconButtonProps = Pick<ButtonProps1, "onClick">;
import React from "react";
// creating function only to explain the concept
const Advanced = () => {
  // State updates
  const [user1, setUser1] = useState<Partial<User>>({});
  setUser1((prev: Partial<User>) => ({
    ...prev,
    name: "Rocky",
  }));
  return <div>3Advanced</div>;
};

/*
🔟 Mental Model (Remember This)

Utility types don’t create new logic
They reshape existing types safely
*/
/*
🔥 Interview-ready summary

“TypeScript utility types are built-in generic helpers that transform, filter, and extract types at compile time to improve reusability, safety, and maintainability.”
*/

// Utility types don't create new logic, they reshape existing types safely
// TypeScript utility types are build-in generic helpers that transform, filter, and
// extract types at compile time to improve reusability, safety, and maintainability.
/*
The precise, correct understanding
1️Utility types are NOT data types

They do not exist at runtime

You cannot create values of a “utility type”

They don’t affect JavaScript output
*/
/*

Built-in utility types are just examples.
You can build your own custom utility types using TypeScript’s type system.

How custom utility types are built (core tools)

Custom utility types are created using type aliases combined with:

Generics

keyof

Mapped types

Conditional types

Indexed access types

infer keyword

All built-in utilities use these.

*/

//1️⃣ Simple custom utility (Mapped Type)
//Example: make all properties nullable
type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

//Usage:

type NullableUser = Nullable<User>;
/*
1️⃣ String utility types (missing)

    Uppercase

    Lowercase

    Capitalize

    Uncapitalize

2️⃣NoInfer(missing)

*/

// ⭐ Type Guard : is any runtime check that allows typescript to narrow a type inside a block
// type guard = prove the type at runtime so ts can trust you at compile time
// 1. typeof
type comb1 = string | number;
const padding2: comb = 23;
if (typeof padding2 === "number") {
  // works for all primitive but not objects or arrays
  console.log("number is : ", padding2);
}
//explaination
/*
what it narrows
  string | number -> number

why it works
  typeof is a runtime operator 
  TS understands its result 
  works only for js primitives

Supported typeof values 
  "string" | "number" | "boolean" | "bigint" |
  "symbol" | "undefined" | "function" | "object"



*/

// 2. instanceof
class Car {
  drive() {}
}
class Bike {
  ride() {}
}
function move(vehicle: Car | Bike) {
  if (vehicle instanceof Car) {
    vehicle.drive();
  } else if (vehicle instanceof Bike) {
    vehicle.ride();
  }
} // works only with classes, not interfaces(don't exist at runtime)

// 3. in
type Admin = {
  role: "admin";
  accessLevel: number;
};
type user = {
  role: "user";
};
function check(person: Admin | user) {
  if ("accessLevel" in person) {
    console.log("is admin");
  } else {
    console.log("is user");
  }
}

// 4. literal / descriminated union
type Success = {
  status: "success";
  data: string;
};

type ErrorResponse = {
  status: "error";
  message: string;
};

type ApiResponse = Success | ErrorResponse;

function handle(res: ApiResponse) {
  if (res.status === "success") {
    res.data; // ✅ Success
  } else {
    res.message; // ✅ ErrorResponse
  }
}

// 5. custom type guard
function isString(value: unknown): value is string {
  return typeof value === "string";
} // value is string : it tells TS, if this function returns true, treat value as string
//usage
function print(value: unknown) {
  if (isString(value)) {
    value.toUpperCase(); // string
  }
}
// more : Type Guard with Arrays, unknown + typegaurds(best practice),

// ⭐ Type Narrowing
// Type narrowing is how TS reduces a broader type (like union) into a more specific type inside a certain code block

// typeof
type comb = string | number;
const padding: comb = 23;
if (typeof padding === "number") {
  // works for all primitive but not objects or arrays
  console.log("number is : ", padding);
}

//explaination
/*
what it narrows
  string | number -> number

why it works
  typeof is a runtime operator 
  TS understands its result 
  works only for js primitives

Supported typeof values 
  "string" | "number" | "boolean" | "bigint" |
  "symbol" | "undefined" | "function" | "object"



*/

// Relation between Type Guard and narrowing : all type guards produe narrowing but not all narrowing requires a custom type guard
// i.e. : typeof is the type guard but narrowing is the effect
/*
we can think like this : 
    Union Type
       ↓
    (Type Guard)
       ↓
    Narrowed Type


*/

/* 


note : in TS narrowing is not type casting from broader size to smaller one like other programming languages,
       because TS is not a runtime language, it got erased at compile time so, no type info exits at runtime
note : TS can only analyze control flow, norrow unions and prevent illegal operations

*/

// we can also narrow without explicit guard
function handle3(role: "admin" | "user") {
  // literal narrowing
  if (role === "admin") {
    // role is "admin"
  }
}

/*
Here is the complete list of TypeScript narrowing concepts (list only, no explanation):

    typeof narrowing

    Truthiness narrowing

    Equality narrowing (===, !==)

    in operator narrowing

    instanceof narrowing

    Discriminated union narrowing

    switch / case narrowing

    Type predicate (custom type guard) narrowing

    Assertion function narrowing (asserts)

    Exhaustiveness narrowing using never

    Assignment-based (control flow) narrowing

    Function overload–based narrowing

    Optional chaining–based narrowing

    Non-null assertion (!) narrowing
*/

// ⭐ Conditional and Mapped Type (Advanced TypeScript)
// ⭐ Conditional type : A conditional type is a type-level if/else
// syntax: T extends U ? X : Y // meaning - if T is assignable to U, result is X, otherwise Y
type IsString<T> = T extends string ? "YES" : "NO";
type A1 = IsString<string>; // YES
type B1 = IsString<number>; // NO
// we can also use this with variables
let a: IsString<"string">; // "YES";

// ⭐conditinal type + unions (distributive behavior)
type toArray<T> = T extends any ? T[] : never;
type A2 = toArray<string | number>;

/*
what happes internally : 

ToArray<string> | ToArray<number>
→ string[] | number[]

it applies to each member of the union
*/
// to stop distribution, wrap T in a tuple : type ToArray<T> = [T] extends [any] ? T[] : never;

// ⭐infer (mind-blowing feature) : infer let us extract types from inside other types
// infer (keyword) : does NOT "infer types", TS already knows how to infer types WITHOUT infer
// what is infer : is a Pattern Variable inside a conditional type
// think : infer X = "put a name here", TS will fill that name IF the PATTERN matches
//examples :
// extract array items
type getItem<T> = T extends (infer U)[] ? U : never;
type A3 = getItem<string[]>; // string // goes to true branch
type B3 = getItem<number[]>; // number // goes to true branch
type C3 = getItem<string>; // never // goes to false branch
//extract return type
type myReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
type A = myReturnType<() => string>; // string // infer R : figure out what R is from this position
//extract Promise Value
type UnWrapPromise<T> = T extends Promise<infer P> ? P : never;
type A4 = UnWrapPromise<Promise<number>>; // number // this is how Awaited<T> works internally

/**
 *
 * 3. Why conditional types are powerful

      They allow:

          Type filtering

          Type branching

          Smart utility types
 */

/*

Key Concepts
  Type-level logic: Perform conditional checks on types
  Type inference: Extract and manipulate types using infer
  Composition: Combine with other TypeScript features
  Utility types: Build powerful type utilities

Common Use Cases
  Type-safe function overloading
  API response type transformations
  Complex type validations
  Building reusable type utilities
  Advanced type inference
 */

/*
3️⃣ Real-world built-in conditional types
      Type	         Internal idea
    Exclude    	    conditional
    Extract	        conditional
    NonNullable	    conditional
    ReturnType	    infer
    Parameters	    infer
    Awaited	        recursive conditional
*/
// ⭐ implement above extract built in
type Extract<T, U> = T extends U ? T : never;
type A5 = Extract<string | number | boolean | [string], string | number>; // string | number
type A6 = Extract<string | number | [string], boolean | number>; // number

// ⭐ conditional types vs keyof

type pickByValue<T, V> = { [K in keyof T as T[K] extends V ? K : never]: T[K] }; // filter by value
type pickByKey<T, V> = { [K in keyof T as K extends V ? K : never]: T[K] }; // filter by key
// using
type User1 = {
  id: number;
  name: string;
  isAdmin: boolean;
  profession: string;
};
type OnlyStrings = pickByValue<User1, string>; // {name: string, profession: string}
type ValueByKeys = pickByKey<User1, "name">; // {name: string}
type ValueByKeys2 = pickByKey<User1, string>; // must not be valid // {id: number, name: string, isAdmin: boolean, profession: string} // because all keys are string // its a bug by the way
// solution for assignable string to keytype
type pickByKeyName<T, V extends keyof T> = {
  [K in keyof T as K extends V ? K : never]: T[K];
};
/*
// we already have buit-in method called Pick<T, K> for above task
// Built-in
type Pick<T, K extends keyof T> = {
  [P in K]: T[P]
}

*/
//type ValueByKeys1 = pickByKeyName<User1, string> // invalid
type ValueByKeys3 = pickByKeyName<User1, "id" | "name">; // {id: number}

const person1: User1 = {
  id: 23,
  name: "manish",
  isAdmin: true,
  profession: "web dev",
};
const myName1: OnlyStrings = {
  name: "manish",
  profession: "web dev",
  //company: "simple" // invalid
};
const myName: OnlyStrings = person1; // allowed but should throw error cause Extra properties (id, isAdmin) must not allowed
console.log("constional type with keyof and PickByValue : ", myName);
// same : extra properties allowed on keys filteration
const myName2: ValueByKeys3 = {
  id: 23,
  name: "manish",
  // profession: "web dev" // invalid
  //company: "simple" // invalid
};
const myName3: ValueByKeys3 = person1; // allowed but should not
console.log("constional type with keyof and PickByValue : ", myName);
// solution to extra properties : zod (runtime) can also solve it
//method 1
type Exact<T, Shape> = T extends Shape
  ? Exclude<keyof T, keyof Shape> extends never
    ? T
    : never
  : never;

// const myIdentity: Exact<typeof person1, ValueByKeys3> = person1; // invalid now
type User2 = {
  id: number;
  name: string;
};
const person2: User2 = {
  id: 1,
  name: "Manish",
};
const myIdentity2: Exact<typeof person2, ValueByKeys3> = person2;

// 7️⃣ Conditional types + never (filtering)
type Exclude<T, U> = T extends U ? never : T;

type A8 = Exclude<string | number | boolean, number>;

// Steps:

// string extends number ? never : string   → string
// number extends number ? never : number   → never
// boolean extends number ? never : boolean → boolean

// Result:

// string | boolean

// 📌 This is real Exclude<T, U>

// 8️⃣ Extract<T, U>
type Extract1<T, U> = T extends U ? T : never; // extract already defined under different topic explaination

type A7 = Extract<string | number | boolean, number | string>;

// Result:

// result : string | number

// 9️⃣ Conditional types with unknown, any, never
// never
type A9 = never extends string ? true : false; // true

// Why?
// Because never is assignable to everything.

// any
type A11 = any extends string ? true : false; // boolean

// Because TS gives up

// unknown
type A10 = unknown extends string ? true : false; // false

// 🔥 10️⃣ Exhaustiveness checking (never trick)

type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number };

function area(s: Shape) {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.radius ** 2;
    case "square":
      return s.size * s.size;
    default:
      const _exhaustive: never = s; // ❗ compile-time error if missed
      return _exhaustive;
  }
}

// 11️⃣ Recursive conditional types
type DeepReadonly<T> = T extends Function
  ? T
  : T extends object
  ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T;

// 📌 Used in:

// Redux

// Zod

// React Hook Form

/*
Best Practices
  Do:
    Use conditional types for complex type transformations
    Combine with infer for type extraction
    Create reusable type utilities
    Document complex conditional types
    Test edge cases in your type definitions

  Don't:
    Overuse complex conditional types when simple types would suffice
    Create deeply nested conditional types that are hard to understand
    Forget about performance implications with very complex types
    Use conditional types for runtime logic

  Performance Considerations
    Deeply nested conditional types can increase compile times
    Consider using type aliases for intermediate results
    Be mindful of TypeScript's recursion depth limits

*/

