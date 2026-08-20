# JavaScript ES2015 (ES6) through ES2025 — Feature Reference

A complete guide to modern JavaScript features with explanations and runnable examples. Each section links to its folder under the matching version directory.

---

## ES2015 (ES6)

### `let` and `const` — Block-scoped declarations
`var` is function-scoped and hoisted; `let` and `const` are block-scoped. `const` prevents reassignment of the binding (object contents can still mutate).

```javascript
let count = 0;
const API_URL = 'https://api.example.com';
```

**Example:** `es2015/let-const/example.js`

---

### Arrow functions
Shorter function syntax with lexical `this` (inherits from enclosing scope, not the call site).

```javascript
const double = n => n * 2;
const sum = (a, b) => a + b;
```

**Example:** `es2015/arrow-functions/example.js`

---

### Template literals
String interpolation and multiline strings using backticks.

```javascript
const msg = `Hello, ${name}!`;
```

**Example:** `es2015/template-literals/example.js`

---

### Destructuring
Unpack values from arrays and objects into distinct variables.

```javascript
const [a, b, ...rest] = [1, 2, 3, 4];
const { name, age = 18 } = user;
```

**Example:** `es2015/destructuring/example.js`

---

### Default parameters
Function parameters can have default values used when `undefined` is passed.

```javascript
function greet(name = 'Guest') { /* ... */ }
```

**Example:** `es2015/default-parameters/example.js`

---

### Rest parameters
Collect remaining arguments into an array.

```javascript
function sum(...nums) { return nums.reduce((a, b) => a + b, 0); }
```

**Example:** `es2015/rest-parameters/example.js`

---

### Spread operator
Expand iterables (arrays, strings) or object properties.

```javascript
const merged = [...arr1, ...arr2];
const config = { ...defaults, ...overrides };
```

**Example:** `es2015/spread-operator/example.js`

---

### Object property shorthand
When key and variable name match, write once.

```javascript
const user = { name, role }; // instead of { name: name, role: role }
```

**Example:** `es2015/object-shorthand/example.js`

---

### Computed property names
Use expressions as object keys.

```javascript
const key = 'id';
const obj = { [key]: 42, [`get${key}`]() {} };
```

**Example:** `es2015/computed-properties/example.js`

---

### Classes
Syntactic sugar over prototypal inheritance with `constructor`, methods, and `extends`.

```javascript
class Dog extends Animal {
  speak() { console.log('woof'); }
}
```

**Example:** `es2015/classes/example.js`

---

### Promises
Represent async operations with `.then()`, `.catch()`, and `.finally()`.

```javascript
fetchUser(1).then(user => console.log(user)).catch(console.error);
```

**Example:** `es2015/promises/example.js`

---

### Symbol
Unique, immutable primitive values — useful as non-enumerable object keys.

```javascript
const id = Symbol('id');
obj[id] = 12345;
```

**Example:** `es2015/symbol/example.js`

---

### Iterators and generators
Custom iteration via `Symbol.iterator` and `function*` with `yield`.

```javascript
function* range(n) { for (let i = 0; i < n; i++) yield i; }
```

**Example:** `es2015/iterators-generators/example.js`

---

### `for...of`
Iterate over iterable objects (arrays, strings, Maps, Sets, generators).

```javascript
for (const item of collection) { /* ... */ }
```

**Example:** `es2015/for-of/example.js`

---

### Map and Set
`Map` — key-value store with any key type. `Set` — collection of unique values.

```javascript
const map = new Map([['a', 1]]);
const set = new Set([1, 2, 2, 3]);
```

**Example:** `es2015/map-set/example.js`

---

### WeakMap and WeakSet
Like Map/Set but keys must be objects and are weakly held (GC-friendly).

**Example:** `es2015/weakmap-weakset/example.js`

---

### Proxy and Reflect
Intercept and customize object operations; Reflect provides matching static methods.

```javascript
const proxy = new Proxy(target, { get(obj, prop) { /* ... */ } });
```

**Example:** `es2015/proxy-reflect/example.js`

---

### ES modules (`import` / `export`)
Native module system replacing CommonJS in modern JS.

```javascript
import { add } from './math.mjs';
export function add(a, b) { return a + b; }
```

**Example:** `es2015/modules/example.mjs`

---

## ES2016

### `Array.prototype.includes`
Check if an array contains a value (handles `NaN` correctly, unlike `indexOf`).

```javascript
[1, 2, NaN].includes(NaN); // true
```

**Example:** `es2016/array-includes/example.js`

---

### Exponentiation operator (`**`)
Raise to a power; also available as `**=`.

```javascript
2 ** 10; // 1024
```

**Example:** `es2016/exponentiation-operator/example.js`

---

## ES2017

### `async` / `await`
Write asynchronous code that reads like synchronous code.

```javascript
async function load() {
  const data = await fetch(url);
  return data.json();
}
```

**Example:** `es2017/async-await/example.js`

---

### `Object.values()` and `Object.entries()`
Return arrays of values or `[key, value]` pairs from an object.

```javascript
Object.entries({ a: 1, b: 2 }); // [['a', 1], ['b', 2]]
```

**Example:** `es2017/object-values-entries/example.js`

---

### String padding (`padStart`, `padEnd`)
Pad strings to a target length.

```javascript
'42'.padStart(5, '0'); // '00042'
```

**Example:** `es2017/string-padding/example.js`

---

### Trailing commas in function parameters
Trailing commas are allowed in parameter lists and calls.

**Example:** `es2017/trailing-commas/example.js`

---

## ES2018

### Object rest/spread
Rest in destructuring collects remaining properties; spread copies object properties.

```javascript
const { id, ...rest } = user;
const updated = { ...user, role: 'admin' };
```

**Example:** `es2018/object-rest-spread/example.js`

---

### Async iteration (`for await...of`)
Iterate over async iterables.

```javascript
for await (const chunk of asyncStream) { /* ... */ }
```

**Example:** `es2018/async-iteration/example.js`

---

### `Promise.prototype.finally`
Run cleanup regardless of resolve or reject.

```javascript
promise.finally(() => hideSpinner());
```

**Example:** `es2018/promise-finally/example.js`

---

### RegExp improvements
`dotAll` (`/s`), named capture groups, lookbehind assertions.

```javascript
/(?<year>\d{4})-(?<month>\d{2})/.exec('2026-01-01').groups;
```

**Example:** `es2018/regexp-improvements/example.js`

---

## ES2019

### `Array.prototype.flat` and `flatMap`
Flatten nested arrays and map+flatten in one step.

```javascript
[1, [2, [3]]].flat(2);
arr.flatMap(x => [x, x * 2]);
```

**Example:** `es2019/array-flat-flatmap/example.js`

---

### `Object.fromEntries`
Convert `[key, value]` pairs back to an object.

```javascript
Object.fromEntries([['a', 1], ['b', 2]]);
```

**Example:** `es2019/object-from-entries/example.js`

---

### `String.prototype.trimStart` / `trimEnd`
Trim whitespace from the start or end of a string.

**Example:** `es2019/string-trim/example.js`

---

### Optional catch binding
Catch blocks without a binding when the error object isn't needed.

```javascript
try { /* ... */ } catch { /* handle without err */ }
```

**Example:** `es2019/optional-catch-binding/example.js`

---

### `Symbol.prototype.description`
Read the optional description passed to `Symbol()`.

**Example:** `es2019/symbol-description/example.js`

---

## ES2020

### BigInt
Arbitrary-precision integers with the `n` suffix.

```javascript
const big = 9007199254740991n;
```

**Example:** `es2020/bigint/example.js`

---

### Dynamic `import()`
Load modules on demand; returns a Promise.

```javascript
const mod = await import('./module.mjs');
```

**Example:** `es2020/dynamic-import/example.js`

---

### Nullish coalescing (`??`)
Return the right side only when the left is `null` or `undefined`.

```javascript
const timeout = config.timeout ?? 3000;
```

**Example:** `es2020/nullish-coalescing/example.js`

---

### Optional chaining (`?.`)
Safely access nested properties without throwing on null/undefined.

```javascript
user?.address?.city;
```

**Example:** `es2020/optional-chaining/example.js`

---

### `globalThis`
Standard way to access the global object in any environment.

**Example:** `es2020/global-this/example.js`

---

### `Promise.allSettled`
Wait for all promises; never rejects — returns status per promise.

**Example:** `es2020/promise-all-settled/example.js`

---

### `String.prototype.matchAll`
Returns an iterator of all matches including capture groups.

**Example:** `es2020/string-match-all/example.js`

---

## ES2021

### `String.prototype.replaceAll`
Replace all occurrences of a string or regex.

```javascript
'test test'.replaceAll('test', 'pass');
```

**Example:** `es2021/string-replace-all/example.js`

---

### Logical assignment (`&&=`, `||=`, `??=`)
Combine logical operators with assignment.

```javascript
a ??= 'default';
b &&= compute();
```

**Example:** `es2021/logical-assignment/example.js`

---

### Numeric separators
Use `_` in numeric literals for readability.

```javascript
const million = 1_000_000;
```

**Example:** `es2021/numeric-separators/example.js`

---

### `Promise.any`
Resolves with the first fulfilled promise; rejects only if all fail.

**Example:** `es2021/promise-any/example.js`

---

## ES2022

### Class fields (public and private)
Instance fields and `#private` fields declared on the class body.

```javascript
class User {
  name = 'Guest';
  #token = null;
}
```

**Example:** `es2022/class-fields/example.js`

---

### Top-level `await`
Use `await` at module top level without wrapping in async function.

**Example:** `es2022/top-level-await/example.js`

---

### `Array.prototype.at`
Index arrays with positive or negative indices.

```javascript
arr.at(-1); // last element
```

**Example:** `es2022/array-at/example.js`

---

### `Object.hasOwn`
Safer replacement for `obj.hasOwnProperty(key)`.

```javascript
Object.hasOwn(obj, 'key');
```

**Example:** `es2022/object-has-own/example.js`

---

### Error `cause`
Chain errors with an explicit underlying cause.

```javascript
throw new Error('failed', { cause: originalError });
```

**Example:** `es2022/error-cause/example.js`

---

## ES2023

### `findLast` and `findLastIndex`
Search arrays from the end.

```javascript
arr.findLast(x => x > 10);
arr.findLastIndex(x => x > 10);
```

**Example:** `es2023/array-find-last/example.js`

---

### Hashbang grammar
`#!` at the start of a script file is valid (Unix shebang support).

**Example:** `es2023/hashbang-grammar/example.js`

---

### Symbols as WeakMap keys
WeakMap keys can now include registered symbols.

**Example:** `es2023/weakmap-symbol-keys/example.js`

---

## ES2024

### `Object.groupBy` / `Map.groupBy`
Group iterable items by a key function.

```javascript
Object.groupBy(items, item => item.category);
```

**Example:** `es2024/object-group-by/example.js`

---

### `Promise.withResolvers`
Create a promise with external resolve/reject handles.

```javascript
const { promise, resolve, reject } = Promise.withResolvers();
```

**Example:** `es2024/promise-with-resolvers/example.js`

---

### `ArrayBuffer.prototype.transfer`
Transfer an ArrayBuffer's memory to a new buffer (zero-copy move).

**Example:** `es2024/arraybuffer-transfer/example.js`

---

## ES2025

### Iterator helpers
Methods on iterators: `map`, `filter`, `take`, `drop`, `toArray`, etc.

```javascript
nums.values().map(x => x * 2).filter(x => x > 5).toArray();
```

**Example:** `es2025/iterator-helpers/example.js`

---

### Set methods
`union`, `intersection`, `difference`, `symmetricDifference`, `isSubsetOf`, etc.

```javascript
setA.union(setB);
setA.intersection(setB);
```

**Example:** `es2025/set-methods/example.js`

---

### Import attributes
Import modules with metadata (e.g. JSON, CSS) using `with { type: 'json' }`.

**Example:** `es2025/import-attributes/example.js`

---

### JSON modules
Import `.json` files as ES modules using import attributes.

**Example:** `es2025/json-modules/example.js`

---

## Running examples

```bash
node es2015/let-const/example.js
node es2015/modules/example.mjs
node es2020/dynamic-import/example.js
```

Some ES2024/ES2025 features require **Node.js 22+**.
