// typescritp gives compile time type safety to javascript variables and many other things (even for react too)
// js type check is runtime and we can cache error in runtime in not in while compile time or writing code
// but many bugs show up only under specific conditions that devs may never simulate
// so, its better to catch those errors at compile time only
// and also we (tester) don't test every combination of data


import { useState } from "react";

// ⭐ basic types in typescript
let name: string = "Basic Component";       // string type: represent text data, supports string method, can use single, double or template literals
const profession: string = "developer";     // literal: inferred as literal "developer" not string, name is not equal to profession, though all string methods are still valid and can be used
let age: number = 25;                       // number : represents all numeric values (no int/float separation), supports integer, floats, NaN, Infinity (and -infinity)
                                            // there is no float in TS/JS, everything is floating-point under the hook, mixing number and biginit is illegal, we must convert number to bigint first to perform any operation
let bigNumber: bigint = 9876543345678998n;  // bigint: represents whole numbers large than (2^53) -1, // alternate syntax : hugeNumber = BigInt(9876543456789987);
let isActive: boolean = true;               // boolean: represents tru/false values. used for flags, toggles, and conditions.
let nothing: null = null;                   // null : explicity empty
let notDefined: undefined = undefined;      // undefined: value not assiged
let symbolId: symbol = Symbol("id");        // symbol: create unique identifiers, useful for creating unique property keys and constants.
let voidValue: void = undefined; //absence of a value, represents no return value, used mostly in function not like here, and functions with void type still returns undefined
// ⭐ Objects type (with big O) : JS concept represent almost anything except null and undefined, it not like an object we create, both are different concepts
let obj: Object = {name: "manish", surname:"raghuwanshi"} // this type is almost useless for application code
console.log("object values", obj);
let obj2 : object = {name: "manish", age: 23} // object type (small o): TS concepts that represent any non-primitive value (objects, interfaces etc), excludes primitive values, and unlike Object it doen't exist at runtime
let ObjValue: Object = 35; // valid
//let objValue: object = 23; // invalid


const user1 = {
  name: "manish",
  age: 23,
  [symbolId]: 1
}
console.log(" user1 symbolId:", user1);
const userKey = Object.keys(user1);
const userName = Object.getOwnPropertyNames(user1);
const userSymbol = Object.getOwnPropertySymbols(user1);
console.log("userKey: ", userKey , " userName: ", userName, " userSymbol: ", userSymbol);

// ⭐ special typescript types

let anything: any = "this type is same as javascript variables, it can be anything"; //avoid if possible, turns off type safety
let unknownType: unknown = "can be anything"; // better than any, we must narrow the type while using/calling, it means its is unknown at the time of declaration
let neverValue: never; // represent value that never occured, used for Errors, infinite loops, exhaustiveness checks
// never = "this code path is impossible"
// never values can never exist at runtime 
/*
Key rule of never:

  A value of type never can never be produced.

  That means:

  No assignment is possible

  No initialization is possible

  No runtime value exists
*/
/*
never use cases:  

  Exhaustive switch / union case checking
  
  Reducers action safety (useReducer, Redux)
  
  Functions that never return (throw, exit, infinite loop) // Error-handling utilities

  Complex union-type APIs
  
  Assertion helpers for impossible states
  
  Discriminated union correctness
  
  Preventing invalid React prop combinations
  
  Filtering types in conditional / utility types

*/

// ⭐ Typescript Approach : TS gives us a level of flexibility too, we can define a variable without specifying the type
// ⭐ Explicit type : explicitly declare the type of a variable // we have discussed this approach above
// ⭐ Type Inference : TS auto determines the type based on the value assigned to the variable

let friend = "Banvari Raghuwanshi"; // auto detects the type of variable friend
console.log("friend name: ", friend, " type inference check: ", typeof friend);  // string
//friend = 23; // not allowed, invalid (allowed in JS but not in TS)
friend = "Abhishek Raghuwanshi"
console.log("friend name: ", friend, " type inference check: ", typeof friend);  // string
// same can be used for every type 

/*

When to Use Each Approach

    Use explicit types for:
        Function parameters and return types
        Object literals
        When the initial value might not be the final type

    Use type inference for:
        Simple variable declarations with immediate assignment
        When the type is obvious from the context

*/

// TS is smart enough to autorecognise the type
//callback inference ( very common in react )
[1, 2, 3].map(n => n * 2)
// n inferred as number

function multiply(a: number, b: number) {
  return a * b // ts auto infers return type as number
}
function add(a: string, b: number) {
  return a + b // ts auto infers return type as string, number will be added as concatenation, mutiplication will not be allowed by the way
}

// note : Avoid any
function greet(name) { } // ❌ implicit any
let count // implicity any
count = 10 
console.log("count : ", count, " and type of count is : ", typeof count);
count = "manish" // allowed
console.log("count : ", count, " and type of count is : ", typeof count);

// note : best practice rule : let TS infer whenver it can, annotate when it must or when intent matters (ie api responses)
// note : Annotate at boundaries, infer inside // check doc for boundaries list
// note : Enable noImplicitAny in your tsconfig.json // it will warn us when any variable/parameter would implicitly have type any. 
// when TypeScript cannot infer the type from the value or context, so it defaults to any automatically.
// why don't ts removes any if that is a problem everywhere ? 
// 1. any exists because ts must interoperate with js
// 2. many js libraries, json data and runtime value can't be typed safely in advance
// 3. any acts as a bridge for migration andn fliexibilty 
/*
Best practice:

      * Use noImplicitAny

      * Avoid any in new code

      * Prefer unknown, generics, and explicit types at boundaries

*/
// ⭐ Arrays

let numbers: number[] = [2, 3, 4, 5];
//or
let moreNumbers: Array<number> = [10, 20, 30, 40];
let strings: Array<string> = ["abc", "aa80j0", "a", "b"];
//or
let colors: string[] = ["red", "green", "blue"];
// Union typed 
let values: (string | number)[] = [1, "a"];
// wrong : let values: string [] | number[]

// spread operator with arrays
const b = [...numbers, 35,65]
console.log("array with spread (...) operator: ", b);


// readonly : a type-level modifier (as const is a value-level assertion)
const arr1 : readonly number [] = [3,4,5] // array content and reference both can't change
// variation confusion
let arr2 : readonly number [] = [3,4,5] // can re-assign but can't mutate
const arr3 : number [] = [3,4,5] // array reference can't change but array contents can change
let arr4 :  number [] = [3,4,5] // can be re-assigned and can mutate
// re-assign : arr = [3,4,454]
// mutate : arr.push(65)

// as const 
const dir  = ["up", "down"] as const; // lock: length, values, mutability

// Type inference in array
let nums = [1,2,34,7];  // number[]
let mixed = [1, 5, "manish", 34, true] // (string | number | boolean)[] // we can only push these types
const arr = [3,5] // readonly [3,5];

// array methods : map, filter, push etc

// multi-D array
let matrix : number[][] = [
  [3,4], 
  [5,6]
]

// array of objects
interface User{
  id: number;
  name: string;
}
let arrObj : User[] = [
  {id: 1, name: 'manish'},
  {id: 2, name: "raghuwanshi"},
  {id: 3, name: "abhishek"}
]
console.log("array of object : ", arrObj);

// generic array functions
function first<T> (arr: T[]): T[] {
  return arr;
}
console.log("generic array function: ", first([5,6,6]));

// keyof with arrays
type keys = keyof string[];
//string[] is equal to Array<string> 
// and Array<T> is an interface with properties and methods
// simplified version 
interface Array<T>{
  length: number;
  push(...items: T[]): number;
  pop(): T | undefined;
  map<U>(fn: (value: T) => U): U[];
  // many more...
}
// so an array i snot just indexed values, it's an object with keys.
// what keyof does : keyof x : means : give me a union of all public prpperty names of type x
// so type keys = keyof string[]
// becomes roughly 
/*
type Keys =
  | number          // numeric index: arr[0]
  | "length"
  | "toString"
  | "push"
  | "pop"
  | "map"
  | "filter"
  | "reduce"
  | ...

*/

// how to use it 
function getArrayProp( arr: string[], key: keyof string[]) {
  return arr[key];
}
let num = getArrayProp(["manish", "raghuwanshi"], "length");
console.log("keyof with array: ", num);
let str = getArrayProp(["manish", "raghuwanshi"], 0);
console.log("keyof with array: ", str);
// so, only predefined (existing) keys of the array are allowed, and you cannot pass “anything”.
// getArrayProp(["a", "b"], "unknown"); // ❌ invalid

// generic version of above 
function getProp<T>(obj: T, key: keyof T) {
  return obj[key];
}
// now arrays work automatically
const array1 = ["x", "y"];

getProp(array1, "length"); // number
getProp(array1, 1);        // string
getProp(array1, "map");    // function

// array destructuring 
const [one, two] = array1;
console.log("array destructuring: ", one, " and ", two);

// array in react (real usage)

//const [user, setUser] = useState<User[]>([]); // user already defined earlier 
//safe update : setUsers(prev => [...prev, newUser]);

let array2: any[] = []; // allowed but should not be used


// ⭐ Tuples ( fixed length array with fixed element types), they don't exist at runtime, only array exist at runtime // note: array kind

let tuple: [string, number] = ["myname", 23];
//let tuple2: [number, string] = ["myname", 33]; // invalid cause order did not matched
tuple[0] = "newname";
tuple[1] = 45;
// tuple[2] = "error"; // "extra"; //Error: Index out of bounds. why: tuple can only have 2 elements

// ⭐ tuple are fixed in length, enforced order
tuple.push(3); // successfully pushed to tuple variable but it should not
// why this happened : TypeScript does NOT enforce runtime invariants. It only reasons about types at compile time.
// TypeScript does NOT enforce runtime invariants.
// It only reasons about types at compile time.
// TS allowed it because TS models JS behavior and it can't invailidate the valid JS (push is defined and executed by JS not TS and push is a runtime JS method)
// we should be using readonly or as const (more preferred) to avoid above case

// ⭐ Destructuring tuple
const [m,n] = tuple;
console.log("tuple destructuring: ", m, " and ", n);




// ⭐ literal : a lieteral is a fixed value

// ⭐ An enum (enumeration) is a special data type that represents a fixed set of named constants,
//Enum

// This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
// to use this change this in tsconfig.json file
// literal types allow you to restrict a variable to an exact value. ts feature
// enum Direction {
//   Up = "UP",
//   Down = "DOWN",
//   Left = "LEFT",
//   Right = "RIGHT"
// }
// enum NumericEnum {
//   Up, //0
//   Down, //1
//   Left, //2
//   Right //3 // increasing automatically but we can set custom values too like we did above
// }
// mixed enum also allowed but rarely used
/*

enum Result {
  Success = 1,
  Failure = "FAIL"
}

*/

// ⭐ we can use object with const
const Direction = {
  Up: "UP",
  Down: "DOWN",
  Left: "LEFT",
  Right: "RIGHT",
} as const; // const make both key and value readonly
type Direction = (typeof Direction)[keyof typeof Direction]; //(typeof Direction)[keyof typeof Direction] → "UP" | "DOWN" | "LEFT" | "RIGHT"
// type explained in Object.ts file

// ⭐ print them all console.log

console.log("name:", name);
console.log("age:", age);
console.log("profession:", profession);
console.log("isActive:", isActive);
console.log("nothing:", nothing);
console.log("notDefined:", notDefined);
console.log("symbolId:", symbolId);

console.log("anything:", anything);
console.log("unknownType:", unknownType);
// console.log("neverValue:", neverValue);
console.log("voidValue:", voidValue);

console.log("numbers:", numbers);
console.log("moreNumbers:", moreNumbers);
console.log("strings:", strings);
console.log("colors:", colors);

console.log("tuple:", tuple);

console.log("Direction object:", Direction);
console.log("move:", move);

console.log("roll:", roll);
console.log("isLoggedIn:", isLoggedIn);
console.log("value:", value);
console.log("r:", r);
console.log("p:", p);
console.log("id:", id);
console.log("sym1:", sym1);
console.log("sym2:", sym2);
console.log("s:", s);

