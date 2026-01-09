# TypeScript Learning Material

This repository demonstrates a comprehensive collection of TypeScript features related to functions, including **basic and advanced function syntax, generics, higher-order functions, asynchronous programming, type safety, and more**. It is structured to highlight best practices, interview-relevant patterns, and real-world usage.

---

## Table of Contents

1. [Introduction](#introduction)
2. [Basic Function Syntax](#basic-function-syntax)
3. [Optional, Default, and Rest Parameters](#optional-default-and-rest-parameters)
4. [Function Return Types](#function-return-types)
5. [Function Overloading](#function-overloading)
6. [Arrow Functions & Lexical `this`](#arrow-functions--lexical-this)
7. [Higher-Order Functions (HOF)](#higher-order-functions-hof)
8. [Generics in Functions](#generics-in-functions)
9. [Asynchronous Functions & Promises](#asynchronous-functions--promises)
10. [Using `this` in TypeScript](#using-this-in-typescript)
11. [Type Safety & Common Mistakes](#type-safety--common-mistakes)
12. [License](#license)

---

## Introduction

This codebase serves as a **TypeScript learning and reference project**, demonstrating how to write functions in TypeScript while leveraging type safety, advanced patterns, and best practices. It includes examples for:

* Basic functions with explicit types
* Optional, default, and rest parameters
* Function return types (`void`, `never`, `Promise<T>`)
* Function overloading
* Arrow functions and `this` context
* Higher-order functions
* Generic functions
* Async/await with proper error handling

This README is structured to **highlight skills and knowledge** an interviewer would be interested in.

---

## Basic Function Syntax

```ts
function add(a: number, b: number): number {
  return a + b;
}
const sum = add(2, 3); // sum: number
```

* **Explicit parameter types** and **return type** are used.
* TypeScript enforces type safety during compilation.

---

## Optional, Default, and Rest Parameters

### Optional Parameters

```ts
function greet(name?: string): string {
  return `Hello, ${name ?? 'Guest'}`;
}
```

### Default Parameters

```ts
function multiply(a: number, b: number = 2): number {
  return a * b;
}
```

### Rest Parameters

```ts
function sumAll(...numbers: number[]): number {
  return numbers.reduce((acc, val) => acc + val, 0);
}
```

---

## Function Return Types

* **`void`**: function returns nothing.
* **`never`**: function never returns (throws error).
* **`Promise<T>`**: function returns a promise.

```ts
function logMessage(msg: string): void { console.log(msg); }
function throwError(msg: string): never { throw new Error(msg); }
async function fetchData(): Promise<string> { return 'Data fetched'; }
```

---

## Function Overloading

```ts
type Combinable = {
  (a: number, b: number): number;
  (a: string, b: string): string;
};
```

* Overloads enforce **compile-time type safety** for same-type parameters.
* Runtime implementation handles logic with type checks.

---

## Arrow Functions & Lexical `this`

```ts
const multiplication = (a: number, b: number) => a * b;

const user = {
  name: 'Alice',
  sayHello() {
    setTimeout(() => console.log(this.name), 1000);
  }
};
```

* Arrow functions **do not have their own `this`**; they capture `this` from surrounding context.

---

## Higher-Order Functions (HOF)

```ts
const addWithCallback = (a: number, b: number, cb: (res: number) => void) => cb(a + b);
function multiplier(a: number) { return (b: number) => a * b; }
```

* Functions that take other functions as arguments or return functions.
* Examples include `map`, `filter`, `reduce`.

---

## Generics in Functions

```ts
function identity<T>(value: T): T { return value; }
const wrapped = <T = string>(value: T): { value: T } => ({ value });
```

* **Generics preserve type safety** while allowing flexible types.
* Supports **multiple generic parameters**.

---

## Asynchronous Functions & Promises

```ts
async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  return response.json() as T;
}
```

* **Async/await syntax** simplifies promise handling.
* Proper typing ensures compile-time safety.
* Supports error handling with `try/catch`.

---

## Using `this` in TypeScript

```ts
function greetings(this: { name: string }) { console.log(this.name); }
greetings.call({ name: 'Abhishek' });
```

* Explicit typing of `this` prevents incorrect usage.
* Works with `call`, `apply`, and `bind`.

---

## Type Safety & Common Mistakes

* Always **avoid `any`**; use generics instead.
* Use `extends` for constraints in generic functions.
* Remember **arrow functions** do not have `this`, `arguments`, or constructors.
* Handle mixed types carefully in overloaded functions.
* Catch errors in async functions with `try/catch`.

---

## Key Takeaways

* TypeScript functions provide **strong typing, overloads, generics, and async support**.
* Proper use of **this, arrow functions, HOFs, and generics** is crucial for type-safe and maintainable code.
* Async/await combined with **typed promises** ensures safer API handling.
* Overloading and type guards enable **compile-time enforcement** of correct usage.

---

## License

This project is licensed under the MIT License.

---

**Author:** Manish Raghuwanshi
**GitHub:** [github.com/yourusername](https://github.com/yourusername)
**Contact:** [manish@manish.com](mailto:manish@manish.com)
