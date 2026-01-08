// ⭐ object types

const customer: { name: string; age: number } = {
  name: "manish", 
  age: 25,
};
console.log("object type(normal) : ", typeof customer);

// ⭐ infer
const customers = {
  name: "manish",  // infered as "string" not "manish"  //const doen't mean "literal" types here
  age: 24
}
// infered type : 
/*

{
  name: string;
  age: number;
}

*/

// inference type with function inside // can be other thing inside like nested object or array etc
const getUser = {
  user(id: number){
    return {id, name: "manish"};
  }
}
// return type infered 
/*

{
  id: number;
  name: string;
}

*/
//note:  inference breaks at boundaries like api response so, must avoid any


// ⭐ readonly 
// ⭐ below syntax is called "inline object type annotation"
const truck : {
  readonly brand: string;
  model: string;
  year?: number; // ⭐ optional property, can be ignored if don't need
} = {
  brand: "ashok leyland",
  model: "dumpher",
  //whatfor: "loading" // ⭐ no extra property allowed (applicable on type alias too)
}
console.log("object readonly type : ", truck);

//we can also achieve it by type keyword syntax

// ⭐ how to force literal type in ts object
const car = {
  brand: "Dodge",
  model: "challanger srt"
} as const
console.log("object type(literal): ", typeof car );
/*
typescript infer the most narrow possible // value become literal type and readonly
{
  readonly brand: "Dodge";
  readonly model: "challanger srt";
}

*/

//we can also achieve literal type using explicit annotation 
const status2: { state: "loading" } = {
  state: "loading",
};



// ⭐ index signature (dynamic keys)

type score = { //this type syntax is called "type alias" or "named object type"
  [player: string]: number; // it tells ts that this object can have any number of properties, where keys are strings and values must be numbers
}
const player1: score = {
  manish : 100,
  banvari: 568,
  abhishek: 789,
  devendra: 765
}
// allowed
player1.suresh = 450; // ✅
player1["rahul"] = 300; // ✅
// not allowed
//  player1.manish = "100"; // ❌ value must be number
// this dynamic type used when we don't know property names (ahead of time) like api responses

// ⭐ excess property checks
type User2 = { name: string };

const u: User2 = {
  name: "Rocky",
  //age: 22 // ❌ error
};
//but this allowed
const temp = { name: "Rocky", age: 22 };
const u1: User2 = temp; // ✅
/*
why this works : 

    TypeScript performs excess property checks only on fresh object literals.
    When assigning a variable, TS sees it as already typed — it only checks that required properties exist, extra properties are ignored.
    TS doen't enforce "no extra properties" on variable // its like ts trusts the developer 
       why : TS can't safely know what the variable will contain in general, enforcing "no extra props" would be too strict and inconvinient
*/
// note: Tuples are fixed-length, so TS enforces length strictly, whether fresh or via variable. No “fresh vs stale” distinction here;
// note: Excess property checks do NOT apply to arrays the same way as objects. TS checks element type. Extra elements are allowed if they match the element type.

// note : read 

// ⭐ object unions
type Success = { status: "success"; data: string };
type Error = { status: "error"; message: string };

type Response = Success | Error;
// ⭐ object intersection // all properties must exist 
type WithId = { id: number };
type WithName = { name: string };

type  userData = WithId & WithName;

// ⭐ keyof with obejects
type home = {id: number; name: string};
type keys = keyof home; // union of keys: here:  "id" | "name"
let key1 : keys = "name";
let key2 : keys = "id";
// let key3 : keys = "email"; // ❌ invalid
// usage : form field validation, mapping api response keys, dynamic filtering (sorting etc), etc

// ⭐ Index Access type: let us look up the type of a property of an object type using its key.
// syntax : type valueType = ObjectType[keyType];
type Student = {
  id: number;
  name: string;
  age: number;
  email: string;
  stream: string; 
  subStream?: string; // optional property
  readonly createdAt: Date; // readonly property
}
type StudentIdType = Student['id']; // number
type StudentCreateAtType = Student['createdAt']; // Date
// using keyof with index access
type StudentType = keyof Student; // type StudentType = "id" | "name" | "age" | "email" | "stream" | "subStream" | "createdAt";
type StudentValueType = Student[StudentType]; // type StudentValueType = number | string | number | string | string | string | Date
// this User[keys] type is very usefull when writing generic code, as it produces a union of all property value types
//below also explains the Object generics (intro only)
function getValue<T, K extends keyof T>(obj: T, key: K): T[K]{ // keyof:  get keys of objects, extends: here, it doen't mean inheritance, it means that K must be assignable to T
  return obj[key];
}
// K extends keyof T : K must be one of the keys of user, K is restricted to valid property names of T, prevents invalid key access
const user3 = {id: 1, name: "manish"};
getValue(user3, "name");
//getValue(user3, "email"); // error

// ⭐ dynamic property type
type product = {
  id: number;
  name: string;
  price: number;
}
type productValue<K extends keyof product> = product[K];
let value: product["price"] = 100; // alternate way : let value: ProductValue<"price"> = 100; // ✅
// can make type-safe dynamic accessors in real apps
// real world use cases : dynamic form handling, state management, mapping api responses etc

// ⭐ Object generics
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K]{
  return obj[key];
}
const user4 = {id: 1, name: "manish"};
getProperty(user4, "name");
//getProperty(user4, "age")// ❌ Error, "age" not in user
// const user5 = {"name", "manish"}; // ❌ Error, "name" not in user // our functions works fine by throwing error, good, no problem
// but
const user6 = getProperty("manish", "toUpperCase"); // allowed because "manish" is a string and "toUpperCase" is a string method 
// and keyof T means "every property name that JS lets you access on a value of type T"
// explaination : String methods a valid keys of "string" because JavaScript auto-boxes primitives into wrapper objects(here : for string : String), and TS models the prototype methos as accessible properties.



// ⭐ generic object types
// we can also define object types with generics
type ResponseData<T> = {
  status: string;
  data: T;
  message: string;
}
const userResponse: ResponseData<{id: number; name: string}> = {
  status: "success",
  message: "OK",
  data: {
    id: 1,
    name: "manish"
  }
}
const productResponse: ResponseData<{id: number; name: string; price: number}> = {
  status : "success",
  message: "OK",
  data: {
    id: 1,
    name: "product",
    price: 100
  }
}

// ⭐ generic mapped object types
type ReadonlyObject <T> = {
  readonly [K in keyof T] : T[K];
}
type User3 = {
  id: number;
  name: string;
  age: number;
  email: string;
  profession?: string; // optional property
  readonly createdAt: Date; // readonly property
};
type ReadonlyUser = ReadonlyObject<User3>;

const developer = {
  id: 1,
  name: "manish raghuwanshi",
  age: 23,
  email: "manish@manish.com",
  createdAt: new Date()
  
}
console.log("generic mapped object types: ", developer);      

// ⭐ generic constraints
// we can constrain generics to objects only 
function mergeObject<T extends Object, U extends Object>(obj1: T, obj2: U){
  return {...obj1, ...obj2};
}
const a1 = {id: 1};
const b1 = {name: "manish raghuwanshi"};
const merged = mergeObject(a1,b1);
console.log("merged object : ", merged);

// keyof variation : keyof extracts, in iterates, extends restricts, as transforms, and T[K] retrieves.
// keyof string : works but dangerous because primitives have wrapper objects. so TS exposes their methods.
// type K = keyof string; // it won't fail instead K becomes the union of methods exist on a string

// ⭐ mapped types : allow us to create new types by transforming existig ones
// syntax
type mappedType<T> = {
  [K in keyof T]: T[K];
}
// example
interface Person2 {
  name: string;
  age: number;
}
// make every property readonly 
type readOnlyPerson <T> = {
  readonly[K in keyof T] : T[K];
}
const Person5 : Person2 = {
  name: "manish raghuwanshi", 
  age: 23
}
type readOnlyValues = readOnlyPerson<Person2>
const readOnlyPerson1 : readOnlyValues = Person5
console.log("readonly mapped types: ", readOnlyPerson1);
// built in mapped types : Partial, Readonly, Required, Pick, Omit, Record etc

// ⭐ conditional object types
// syntax
type conditionalType <T, U> = T extends U ? T : U;




// ⭐ nested object
const users: { [key: string]: { name: string; age: number } } = {
  rocker: { name: "rocker", age: 20 },
  alice: { name: "alice", age: 25 },
  bob: { name: "bob", age: 30 },
}; //Double {} is never allowed in TypeScript object type definitions.
console.log(users);

// In typescript, {key: string} defines a real property named key
// so, {{key: string}: ...} is not valid JS/TS syntax --- parser fails
// {[key:string]: ...} defines an index signature (dynamic keys)

// object/Object/{} : object : non primitive, Object: all except null and undefined, {}: all except null and undefined (very broad, better to use proper object shape with it)
// common mistakes : using or infering any for objects, forgetting readonly for props, using {} instead of proper types, overusing type assertions

/*
⭐ what we have covered so far:

      What is an object in TypeScript?

      Object type annotations (basic)

      Object inference

      const vs as const

      Optional properties (?)

      Readonly properties

      Index signatures (dynamic keys)

      Excess property checks

      Object unions

      Object intersection (&)

      keyof with objects

      Indexed access types

      Object generics

      Mapped types (object transformers)

      Conditional object types

      Object vs object vs {}

      Object mutation & narrowing

      Objects in React

*/
// note : almost all above subtopics applicable to "interface" and "type alias" too.

// ⭐ type
// type keyword is used to create custom type
// it is also called type alias type doesn’t create a brand new type, it just gives a name to an existing type or the compbination of types.
type myName = string;
const name1: myName = "manish raghuwanshi"
console.log("Type Aliases: ", name1);

type User = {
  id: number;
  name: string;
  age: number;
  email: string;
  profession?: string; // optional property
  readonly createdAt: Date; // readonly property
};

// ⭐ using type
const user1: User = {
  id: 1,
  name: "manish",
  age: 23,
  email: "anything@any.com",
  createdAt: new Date(),
}; // if we miss any property except profession(ts optional) it will give error
user1.id = 2; // valid
// user1.profession = "developer"; // valid
// user1.createdAt = new Date(); // Error: Cannot assign to 'createdAt' because it is a read-only property.

console.log(user1);



/*
//detailed explanation about the usage of sign ":" in ts : 

            Use Case	                    Example

    Variable	                    let x: number;
    Function Parameter	            function add(a: number, b: number)
    Function Return Type	        function greet(): string {}
    Object Property	                let obj: { name: string; age: number }
    Tuple	                        let point: [number, number]
    Class Property	                name: string; age: number;
    Interface / Type	            interface User { name: string; age: number }
    Destructuring	                const { name, age }: { name: string; age: number } = user;
    Function Type Alias	            type Add = (a: number, b: number) => number
    Generic / Type Parameter	    function wrap<T>(value: T): T[] {}
    Enum / Literal variable	        const role: Roles = "admin"

// so, colon can be used anywhere TS expect a type, it never assign a value that's waht equal (=) does.
In TypeScript, the colon (:) is used for type annotation. It indicates that the variable, parameter, or property that precedes it is being assigned a specific type. This helps TypeScript understand what kind of data is expected, enabling type checking and providing better tooling support.
*/

// ⭐ enum : Used when you need named constants that exist at runtime.
// This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
// to use this change this in tsconfig.json file
// literal : a lieteral is a fixed value
// An enum (enumeration) is a special data type that represents a fixed set of named constants,
// This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
// to use this change this in tsconfig.json file
// literal types allow you to restrict a variable to an exact value. ts feature
/*
enum Direction {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT"
}
enum NumericEnum {
  Up, //0
  Down, //1
  Left, //2
  Right //3 // increasing automatically but we can set custom values too like we did above
}
//mixed enum also allowed but rarely used
*/

// Detailed explanation of enum and why we need them
/* 

if literal union types already exist, why do we even need enums?
Here is the clear answer:

Why we need enum when we already have literal unions?
Because enum provides features that union literals do not:

        Feature	                                     enum	     union literal types

Exists at runtime (in JS output)	                ✔ Yes	        ❌ No
Can be iterated (loop through values)	            ✔ Yes	        ❌ No
Can have numeric auto-increment values	          ✔ Yes	        ❌ No
Can be used like an object reference	            ✔ Yes	        ❌ No
Lightweight type safety without string repetition	✔ Yes	        ❌ No
Uses namespace-style grouping	                    ✔ Yes	        ❌ No

*/
{
  // Interface
  // interface can be merged using same name but only when
    // same name used
    // same module or global scope or global script // // global script : no import/export and top level code, no block scope
    // same block scope

  interface Person {
    name: string;
    age: number;
    gender?: string;
  } // comma syntax : valid but not common, mostly used for objects
  //below is colon syntax which is more common in type and interface
  const person1: Person = {
    name: "manish",
    age: 23,
  };
  console.log(person1);
}
// console.log(person1); // error // out of block scope

interface Person {
  fullName: string;
  gender?: string;
}
interface Person {
  nationality: string; // interface merging
  // fullName: number; // error: Duplicate identifier 'name'
} // we can reopen interface and add more properties
const person2: Person = {
  nationality: "indian",
  fullName: "manish kumar",
  gender: "male", // optional
};
console.log(person2);
// note : explicit merge: we can merge two different interfaces using extends keyword also
interface additionalInfo extends Person {
  weight: number;
  height: number;
}
const person3: additionalInfo = {
  fullName: "manish raghuwanshi",
  nationality: "indian",
  weight: 90,
  height: 6.1,
};
console.log(person3);

// or with type alias
interface Employee {
  empId: number;
  department: string;
}
type Employees = Person & Employee;
const emp1: Employees = {
  empId: 101,
  department: "IT",
  fullName: "alice",
  nationality: "american",
};
console.log(emp1);
//we can also merge two interfaces using module augmentation  //Module Augmentation is a TypeScript feature that allows you to add new properties, methods, or interfaces to an already existing module
// Index Signatures
interface StringArray {
  [index: number]: string;
}

const arr: StringArray = ["a", "b", "c"];
console.log(arr);
interface NumberDictionary {
  [key: string]: string;
  gender: string; // specific property
  //length: number; // length is a number which is fine until this interface used for objects where other properties are string
  // we can solve it by using union if we want ie -   [key: string]: string | number;
}
const dict: NumberDictionary = {
  age: "twenty five",
  name: "manish",
  gender: "male",
  1: "one", // valid, 1 is converted to "1" internally
  //note : structured writing practice : always use natural sort (natural order sorting or alphanumeric sorting) for such cases cause when you will do console.log (anything) then it will shown sorted as natural sorted
}; // number to string possible in ts/js but string to number is not possible because number index is converted to string index in js engine

console.log(dict);

// ⭐ ENUM vs TYPE ALIAS vs INTERFACE
/*
| Feature                        |                   **enum**                    |            **type**              |               **interface**               |
| ------------------------------ | :------------------------------------------:  | :----------------------------:   | :---------------------------------------: |
| **Purpose**                    |     Define a set of named constant values     |   Create aliases for any type    | Define object/structure shape (blueprint) |
| **Runtime presence**           |                       ✔                       |                ❌               |                      ❌                   |
| **Can represent primitives**   |                       ✔                       |                ✔                |                      ❌                   |
| **Can represent a union type** |                       ❌                      |                ✔                |                      ❌                   |
| **Can extend**                 |                       ❌                      |                ❌               |                      ✔                    |
| **Can be merged / reopened**   |                       ❌                      |                ❌               |                      ✔                    |
| **Best used for**              | Fixed constant values (modes, states, roles)  | Reusable/complex types, unions   |      Object models & class contracts      |


*/
