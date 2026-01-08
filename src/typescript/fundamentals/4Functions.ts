// ⭐ Functions with typescript

// ⭐ Basic Syntax
function add(a:number, b:number): number {
    return a + b;
}
const sum = add(2,3); // sum is of type number
console.log(sum);


let m : number;
let n : number;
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

// ⭐ TS also allows us to define function using type or interface 
type dividation = (a: number, b: number) => number;
const divide: dividation = (a, b) => a+b ;
const result = divide(10, 2); // result is of type number
console.log(result);

// ⭐ optional parameters
function greet(name?: string) : string {
    return `Hello, ${name ? name : "Guest"}`;
}
const greet1 = greet("manish");
console.log(greet1);

// ⭐ default parameters
function multiply(a: number, b: number = 2): number {
  return a * b;
}

console.log(multiply(5));    // 10
console.log(multiply(5, 3)); // 15
/*
Difference:

? → parameter may be undefined.

= → parameter defaults to a value if not provided.
*/

// ⭐ rest parameters
function sumAll(...numbers: number[]): number {
    return numbers.reduce((acc, val) => acc+val, 0 );
}//...numbers collects all arguments into an array, without rest operator only one item will be allowed.
console.log(sumAll(1,2,3,4,5,6));

// ⭐ function return type
// we can explicitly define return type: void, never(never return eg throws an error), promise<T>(function return a promise)
function logMessage (msg: string): void {
    console.log(msg);
    
}
logMessage("This is a log message. for void function type");
/*
function logMessage (msg: string): never { // A function returning 'never' cannot have a reachable end point.
    console.log(msg);
    
}
*/
//  never return type function, it always throws an error, it never return anything cause it never reaches end point, (not exit at runtime only compile time)
function throwError (msg: string): never {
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
fetchData().then(data => {
    console.log("using then : ", data);
})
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
}
const combine: Combinable = (a: any, b: any) => {
    return a + b;
}
console.log(combine(2,4));
console.log(combine("manish", "raghuwanshi"));
console.log(combine("22222", 4)); // will work but not type safe

// different approach
type comb = string | number;
const combine2 = (a: comb, b: comb): comb => {
    if(typeof a === "string" && typeof b === "string") {    
        return a + b;
    } else if (typeof a === "number" && typeof b === "number") {
        return a + b;
    };
    throw new Error("Invalid arguments"); // to handle mixed types but this will break the running code flow, we will have to use try catch block while calling this function with mixed types
    //return a safe fallback instead of throwing error
    //return 0; // or ""
}

console.log(combine2(2,6));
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
}
combinedNumber(2, 3); // valid
combinedNumber("foo", "bar"); // valid
// combinedNumber(2, "bar"); // compile time error
// combinedNumber("foo", 3); // compile time error

// ⭐ below is just to explain extra concepts of TS not related to functions directly, 

// ⭐ symbol type 
const INTERNNAL = Symbol("Internal");
function attachSymbol(obj: any) {
    obj[INTERNNAL] = {createAt: Date.now()};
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
console.log("just to test end of the code ");
