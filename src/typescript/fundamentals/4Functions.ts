// ⭐ Functions with typescript

// ⭐ Basic Syntax
function add(a: number, b: number): number {
  return a + b;
}
const sum = add(2, 3); // sum is of type number
console.log(sum);

let m: number;
let n: number;
/*
function multiply(m,n) : number { // invalid
    return m * n;
}
*/

/*

❗ Why is it invalid?

TypeScript needs to know the type of each parameter clearly. Even if variables with the same name exist outside, function parameters shadow those variables.

Inside the function, m and n mean new parameters, not the variables declared above.

*/
/*
Explanation:

a: number → parameter a must be a number.

b: number → parameter b must be a number.

: number after parentheses → function returns a number.

If we try add(2, "3") → TypeScript will give a compile-time error.

*/

// without return : undefined (by default)
function manish() {}
console.log(
  "function that has no explicit return (in explicit return type: ",
  manish()
);

// ⭐ TS also allows us to define function using type or interface
type dividation = (a: number, b: number) => number;
const divide: dividation = (a, b) => a + b;
const result = divide(10, 2); // result is of type number
console.log(result);

// ⭐ optional parameters
function greet(name?: string): string {
  return `Hello, ${name ? name : "Guest"}`;
}
const greet1 = greet("manish");
console.log(greet1);

// ⭐ default parameters
function multiply(a: number, b: number = 2): number {
  return a * b;
}

console.log(multiply(5)); // 10
console.log(multiply(5, 3)); // 15
/*
Difference:

? → parameter may be undefined.

= → parameter defaults to a value if not provided.
*/

// ⭐ rest parameters
function sumAll(...numbers: number[]): number {
  return numbers.reduce((acc, val) => acc + val, 0);
} //...numbers collects all arguments into an array, without rest operator only one item will be allowed.
console.log(sumAll(1, 2, 3, 4, 5, 6));

// ⭐ function return type
// we can explicitly define return type: void, never(never return eg throws an error), promise<T>(function return a promise)
function logMessage(msg: string): void {
  console.log(msg);
}
logMessage("This is a log message. for void function type");
/*
function logMessage (msg: string): never { // A function returning 'never' cannot have a reachable end point.
    console.log(msg);
    
}
*/
//  never return type function, it always throws an error, it never return anything cause it never reaches end point, (not exit at runtime only compile time)
function throwError(msg: string): never {
  throw new Error(msg);
}

//throwError("This is an error message. for never function type");
// we can use above function to return the direct error but below js code will not run if js throws error, JS stops executing the current flow  ( js runtime behaviour not TS issue)
// so, we are using try catch block to handle it
try {
  throwError("This is an error message. for never function type");
} catch (error) {
  console.error("Caught an error:", error);
}
// promise return type function // promise is a placeholder for a future value.
// promise is an object that represents a value that may be available now, later or never.
async function fetchData(): Promise<string> {
  return "Data fetched successfully.";
}
console.log(fetchData);
// accessing the promise result
// method 1: using "then"
fetchData().then((data) => {
  console.log("using then : ", data);
});
// method 2: using async/await
async function getData() {
  const data = await fetchData();
  console.log("using await: ", data);
}
getData();

// ⭐ function overloading;
type Combinable = {
  (a: number, b: number): number;
  (a: string, b: string): string;
};
const combine: Combinable = (a: any, b: any) => {
  return a + b;
};
console.log(combine(2, 4));
console.log(combine("manish", "raghuwanshi"));
console.log(combine("22222", 4)); // will work but not type safe

// different approach
type comb = string | number;
const combine2 = (a: comb, b: comb): comb => {
  if (typeof a === "string" && typeof b === "string") {
    return a + b;
  } else if (typeof a === "number" && typeof b === "number") {
    return a + b;
  }
  throw new Error("Invalid arguments"); // to handle mixed types but this will break the running code flow, we will have to use try catch block while calling this function with mixed types
  //return a safe fallback instead of throwing error
  //return 0; // or ""
};

console.log(combine2(2, 6));
console.log(combine2("hello ", "world"));
try {
  console.log(combine2("a", 2));
} catch (e) {
  console.error(e);
}
// console.log(combine2(2, "world")); // will throw error at runtime
// overloading compile time safety by enforcing same-type arguments (Strong typing)
type comb2 = string | number;
const combinedNumber = <T extends comb2>(a: T, b: T): T => {
  return (a as any) + b;
};
combinedNumber(2, 3); // valid
combinedNumber("foo", "bar"); // valid
// combinedNumber(2, "bar"); // compile time error
// combinedNumber("foo", 3); // compile time error

// ⭐ below is just to explain extra concepts of TS not related to functions directly,

// ⭐ symbol type
const INTERNNAL = Symbol("Internal");
function attachSymbol(obj: any) {
  obj[INTERNNAL] = { createAt: Date.now() };
}
/*
Why useful in React:

No risk of overwriting props.id

Hidden from JSX spreading {...props}
*/
// ⭐ other usecases of symbol type
/*
prevent prop name collisions in libraries
metadata on DOM nodes
react cotext internals
safer plugin/ extension architecture
*/

// ⭐ This : is a runtime context object, its value is not fixed at function creation, it is determined by how the funciton is called.
// this in the global scope
function show() {
  //   console.log(this); // any type not allowed in strict mode
}

show();

const User = {
  name: "Alice",
  sayHi: function () {
    console.log(this.name);
  },
};

console.log(User.sayHi());
// fucntion is called through the object, this refers to the object before the dot
const Person = {
  name: "Alice",
  sayHi: function () {
    console.log(name); // without this
    console.log("Hi, my name is xyz");
  },
};

console.log(Person.sayHi());

// this in nested function
const User1 = {
  name: "manish kumar",
  output: function () {
    const sayHi = () => {
      console.log(this.name); // lexical this
    };
    sayHi();
  },
};
console.log("nested this: ");
User1.output();

// typing this
// typescript allows explicit typeing of this
function greetings(this: { name: string }) {
  console.log(this.name);
}
//prevent incorrect usage
// greetings(); // Error
greetings.call({ name: "Abhishek" });
// this with call, apply, and bind // less often // replacement : arrow functions
type User = {
  name: string;
};

function introduce(this: User, greeting: string, punctuation: string) {
  console.log(`${greeting}, I am ${this.name}${punctuation}`);
}

const user1: User = { name: "Alice" };
const user2: User = { name: "Bob" };

/* ---------------- call ---------------- */
// call → invoke immediately, args one by one
introduce.call(user1, "Hello", "!");
// Hello, I am Alice!

/* ---------------- apply ---------------- */
// apply → invoke immediately, args as an array
introduce.apply(user2, ["Hi", "!!"]);
// Hi, I am Bob!!

/* ---------------- bind ---------------- */
// bind → returns a new function, call later
const introduceAlice = introduce.bind(user1, "Hey");

introduceAlice("?");
// Hey, I am Alice?

// ⭐ arrow functions  :
// basic syntax
const ArrFunction = (a: number, b: string) => {
  // with parenthesis and braces : explicit return
  if (typeof a === "number") {
    return a;
  } else {
    return b;
  }
};

// variations of arrow functions
// implicit return
const multiplication = (a: number, b: number) => a * b; // no braces : implicit return;

// explicit return
const division = (a: number, b: number): number => {
  return a / b;
};
// single parameter
const square = (a: number) => a * a;
// no parameter
const random = () => Math.random();
// this is lexical : arrow function do not have their own "this". they capture this from the surrounding scope
const user = {
  name: "Alice",
  sayHello() {
    setTimeout(() => {
      console.log(this.name); // ✅ Alice
    }, 1000);
  },
};
// arrow function can't be used as constructor
// has no argumnet object
// has no this binding
// avoid arrow function when we need a dynamic this, a constructor, arguments object, prototype
// use arrow fucntion when writing callbacks, preserving this, shrot utility functions, functional programming

// note : arguments - is a special array like object available inside normal(no-arrow) functions that containls all arguments passed to the funciton, regardless of how many parameters are defined.

// ⭐ HOF (Higher Order Function) : a function that takes another function as argument or returns a function;
//  function as parameter
const Addition = (a: number, b: number, cb: (result: number) => void) => {
  const result = a + b;
  cb(result);
};
console.log("HOF first : ");
Addition(23, 34, (result) => console.log(result));

// function return another function
function multiplier(a: number) {
  return function (b: number) {
    return a * b;
  };
}
const multipliedBy2 = multiplier(2);
console.log("fucntion return function : ", multipliedBy2(5));

// arrow function version
const multiplier2 = (a: number) => (b: number) => a * b;
console.log("arrow function version : ", multiplier2(2)(5));
// built-in higher order functions : map, filter, reduce etx
// common mistakes
//❌ Calling function instead of passing it
// setTimeout(sayHello(), 1000); // wrong
// setTimeout(sayHello, 1000); // correct

// ⭐ Generic function
// a generic functiona allows you to write a function that works with diffent types while preserving type safety
// syntax
function functionName<T>(parameter: T): T {
  return parameter;
}
// <T> -> declares a generic type parameter (T is a placeholder for a type)
// () : T {} -> T is return type

// calling generic function
functionName<number>(10); // can be used for any type

// generic arrow function
const functionName2 = <T>(parameter: T): T => parameter;

// multiple generic parameters
const functionName3 = <T, U extends keyof T>(
  parameter1: T,
  parameter2: U
): T[U] => parameter1[parameter2];

// as HOF (higher order function)
function createLogger<T>(value: T) {
  return function () {
    console.log(value);
  };
}

function wrapped<T = string>(value: T): { value: T } {
  return {
    value,
  };
}

// api response
function fetchData2<T>(data: T): Promise<T> {
  return Promise.resolve(data);
}
// when not sure about the type, never use "any" type, use generic
//common mistakes
function printLength<T>(value: T) {
  // console.log(value.length); // error : property "length" does not exist on type "T"
}
//solution
function printLength2<T extends { length: number }>(value: T) {
  console.log(value.length);
}

// advance pattern
function fetchAndResponse(url: string, callback: (data: string) => void) {
  const data = "fetched data";
  callback(data);
}

// function type aliases
type Operation = (x: number, y: number) => number; // define the function type/ shape of a function
const addFn: Operation = (a, b) => a + b; // declares a variable called addFn and forces it to follow the "Operation" function contract

// partial application / currying
const multi = (a: number) => (b: number) => a * b;
console.log(multi(5)(34));

// Async/Promise function with generics
async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  return response.json() as T;
}

console.log("just to test end of the code ");
