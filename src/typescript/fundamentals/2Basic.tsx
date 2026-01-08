// additional/advanced typescript types and features
// ⭐ Advanced Types in TypeScript

import { useState } from "react";

// ⭐ Null and undefined : both are primitive types like string and numbers
// these exist because in real apps we need to deal with missing user input, deleted data, network failures, etc.
// we don't need these two normally  so we need to handle them explicitly
// strictNullChecks : default is disabled but
let nullVar: null; // nullVar auto infer as null


// note : "strict" : true
/*
implicitly enables: 
    strictNullChecks

    noImplicitAny

    strictFunctionTypes

    strictPropertyInitialization

    noImplicitThis

    useUnknownInCatchVariables

*/
//optional chaining
type User5 = {
  name: string;
  address?: number; // optional chaining : returns undefined not null
};
//Nullish Coaliescing : ??
function printMileage(mileage: number | null | undefined) {
  console.log(`Mileage: ${mileage ?? 'Not Available'}`);
}

printMileage(null); // Prints 'Mileage: Not Available'
printMileage(0); // Prints 'Mileage: 0'

// ⭐ Union Types
let unionVar: number | string;
unionVar = 42;
console.log("union type one : ", unionVar );
unionVar = "Hello, TypeScript!";
console.log("union type two : ", unionVar );

function combine(a: string | number, b: string | number) {
//   return a + b; // ❌ ERROR:  TS doesn't know + mean concatenation or addition here
}

// why we use union types ?
// to allow a variable to hold multiple types of values
// helps in scenarios where a value can be of different types
// to avoid any type and maintain type safety
// still keeps the strong typing feature of typescript

// union with literal types
type Status1 = "success" | "error" | "loading";
let currentStatus: Status1;
currentStatus = "success"; // valid
// currentStatus = "pending"; // ❌ ERROR: not assignable
console.log("current status : ", currentStatus );

// exhaustiveness checking with union types
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.size ** 2;
    default:
      const _never: never = shape; // safety check
      return _never;
  }
}
const myCircle: Shape = { kind: "circle", radius: 5 };
console.log("area of circle : ", area(myCircle)); // 78.53981633974483

// real world scenario
type ButtonProps =
  | { variant: "link"; href: string }
  | { variant: "button"; onClick: () => void };

function Button(props: ButtonProps) {
  if (props.variant === "link") {
    return <a href={props.href}>Link</a>;
  }
  return <button onClick={props.onClick}>Click</button>;
}

// ⭐ Intersection Types
// combining multiple types into one, must satisfy all types
type Person = {
  name: string;
  age: number;
};
type Employee = {
  employeeId: number;
};
type EmployeePerson = Person & Employee;
const emp1: EmployeePerson = {
  name: "Alice",
  age: 30,
  employeeId: 1234,
};
console.log("employee person : ", emp1 );
// intersection with functions
type HasName = { name: string };
type HasAge = { age: number };

function printPerson(p: HasName & HasAge) {
  console.log(p.name, p.age);
}
printPerson({ name: "Bob", age: 25 });
// intersection with interfaces and types
interface A {
  a: number;
}

interface B {
  b: number;
}

type C = A & B; // equivalent to interface C extends A, B {}
const objC: C = { a: 1, b: 2 };
console.log("object of intersection type C : ", objC );
//intersetion in reac real -world 
type baseProps = {
  className?: string;
}
type buttonProp = {
  onClick: () => void;
}
type Props = baseProps & buttonProp;
function Button2 (props: Props){
  return <button className={props.className} onClick = {props.onClick} />;
  
}
// there are many more usefull cases to discuss here and in real world of intersection

// ⭐ literal and union types
// A literal type is a type that can only hold exact, specific values/value.
// A union type is a type that allows one of several types/values, combined with |. it can combine any types (even different types) including literal types.

// ⭐ literal type
// literal types restric a variable to an exact value instead of a generic type like stirng, number, boolean etc
// different sysntax in literal

// ⭐ string literal
let name: "manish"; // string literal
let status: "success" | "failed" | "pending"; //without literal- let status: string; 
status = "success"; // valid
console.log(status);

status = "failed"; // valid
console.log(status);
//status = "inprogress"; // error

// ⭐ number literal
let dice: 1 | 3 | 5 | 7; // without literal- let dice: number;
dice = 5; // valid
console.log(dice);
// and more... for other type like boolean, null, undefined etc. we can also use mixed leteral.

// ⭐ boolean
type Flag = true | false;

let isLoggedIn: Flag;
isLoggedIn = true; // ✔
isLoggedIn = false; // ✔
// isLoggedIn = "yes"; // ❌ ERROR

// ⭐ null / undefined

type Nullable = null | undefined;

let value: Nullable;
value = null; // ✔
value = undefined; // ✔
//value = 0;          // ❌ ERROR

// ⭐ mixed
type Result = "success" | 0 | 1 | true | false | null;

let r: Result;
r = "success"; // ✔
r = 0; // ✔
r = false; // ✔
//r = "fail";    // ❌

// ⭐ tuple literal
type Point = [number, number];

let p: Point;
p = [0, 0]; // ✔
//p = [1, 2, 3];    // ❌ ERROR (too long)
//p = ["x", "y"];   // ❌ ERROR (wrong type)

// ⭐ bigInt literal
type BigIds = 1000n | 2000n;

let id: BigIds;
id = 1000n; // ✔
//id = 3000n; // ❌ ERROR

// ⭐ symbol literal
const sym1 = Symbol("A");
const sym2 = Symbol("B");

type MySym = typeof sym1;

let s: MySym;
s = sym1; // ✔ only this symbol
//s = sym2; // ❌ ERROR

// Object with literal property values
type HTTPSuccess = {
  status: 200 | 201 | 204;
  statusText: "OK" | "Created" | "No Content";
  data: any;
};
// template literal : Template literal types are TypeScript-specific and allow you to construct new string types by combining other literal types using backticks () and interpolation ${}`.
type Size = 1 | 2;
type Status = "Active" | "Inactive";
type Item = `Item-${Size}-${Status}`;

// "Item-1-Active" | "Item-1-Inactive" | "Item-2-Active" | "Item-2-Inactive"
/*

Best Practices
  Do's and Don'ts
    Do:
      Use literal types for fixed sets of values (enums, configuration options)
      Combine with union types for better type safety
      Use template literal types for string pattern matching
      Leverage type inference when possible
      Document the meaning of literal types
    Don't:
      Overuse literal types when a more general type would be better
      Create extremely large union types that hurt performance
      Use string literals when an enum would be more appropriate

*/

// ⭐ union type
// union type allow a variable to accept more than one type or value using the the symbol "|"
let userId: string | number; //union // ":" used to define and "=" used to assign (directly or after declaration)
userId = 10;
console.log(userId);

userId = "manishId";
console.log(userId);

// userId = true; // error
// union with letral
type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT"; // literal union
let move: Direction; // ":" this sign also used to annotate the type, no value assign yet
move = "UP"; // ✔ valid
console.log(move);

move = "DOWN"; // ✔ valid
console.log(move);

//move = "UPP";   // ❌ ERROR

let newDirection: Direction | "East" | "West" | "North" | "South"; // union of literal type and new literal values
newDirection = "East";
console.log(newDirection);
newDirection = "UP";
console.log(newDirection);
// newDirection = "Northeast"; // error

// DefinitelyTyped : is a comminuty repository that provides external TS type definitions (@types/*) for JS libraries that don't ship with their own types.
// DefinitelyTyped is a translation layer that explains JS libraries to TS.
// reason : most popular libraries were originally written in plain JS
// we don't need @types/* for libraries that ship with their own types (written in TS)
// so, a library written in TS, don't need DefinitelyTped (react(we needed DT before 2020 but not now), axios etc), but we need it for JS written libraries (jquery, express, lodash etc)
// TS written : npm install axios
// JS written : npm install --save-dev @types/jquery
/*
npm install --save-dev package-name
# or
npm i -D package-name

// this tells npm that this package is needed only during development, not at runtime
*/

/*
Runtime vs Development (very important distinction) (depedencies vs devDependencies)

    🟢 dependencies

        Used when the app is running

            React

            React DOM

            Axios

            Express (server runtime)

        These are required in production.

    🔵 devDependencies

        Used only while developing

            TypeScript

            ESLint

            Prettier

            Vite / Webpack

            Jest

            @types/* (DefinitelyTyped)

        These are NOT needed after build.
*/

// ⭐ TS casting // type assertion
// two ways to cast in TS

// 1. angle bracket syntax
// const el = <HTMLDivElement>document.getElementById("app"); // syntax problem as erasablesyntaxonly

// 2. as keyword
const el2 = document.getElementById("app") as HTMLDivElement;

const x = "123" as unknown as number; // ❌ allowed but unsafe // runtime bug // this is called force casting

// TS class : TS classes extend JS classes by adding compile-time type safety
// not covering here cause in react we don't need TS classes anymore, valid and supported but not required, needed or recommended

// TS configuration
// tsconfig.json file is the heart of every TS project, it tells TS compiler how to process our code, which file to include/exclude, which feature to enable/disable etc
/*
Key Concepts & Explanations
    compilerOptions: Controls how TypeScript compiles your code (e.g., target, module, strictness).
    include: Files or folders to include in the compilation.
    exclude: Files or folders to exclude.
    files: Explicit list of files to include (rarely used with include).
    extends: Inherit options from another config file.
    references: Enable project references for monorepos or multi-package setups. 

*/
//You do not need project references unless you’re building a monorepo with shared packages (UI library, utils, etc.).
/*

Monorepo is about how you organize code in your repository.
It does not dictate whether your app is monolithic or microservice.
But it makes shared code and build management easier, especially for multi-app/multi-service systems.


*/

/*
TS Tools
    Bundlers: Vite, Webpack, Parcel
    Testing: Jest, React Testing Library, Cypress
    Linting/Formatting: ESLint, Prettier, Stylelint
    Documentation: TypeDoc, Storybook
    Performance: Web Vitals, Lighthouse

*/

