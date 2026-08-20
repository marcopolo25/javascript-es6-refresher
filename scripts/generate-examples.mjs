import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

const features = {
  es2015: {
    'let-const': `// Block-scoped variable declarations
let count = 0;
count = 1;

const PI = 3.14159;
// PI = 4; // TypeError

if (true) {
  let blockScoped = 'only in this block';
  console.log(blockScoped);
}
console.log({ count, PI });`,

    'arrow-functions': `// Concise syntax; lexical 'this'
const add = (a, b) => a + b;
const square = x => x * x;
const greet = name => console.log(\`Hello, \${name}\`);

const timer = {
  seconds: 0,
  start() {
    setInterval(() => {
      this.seconds++;
      console.log(this.seconds);
    }, 1000);
  },
};

console.log(add(2, 3), square(4));
greet('Marco');`,

    'template-literals': `const name = 'Marco';
const role = 'engineer';

const greeting = \`Hello, \${name}! You are a \${role}.\`;
const multiline = \`
  Line 1
  Line 2
\`;

console.log(greeting.trim());
console.log(multiline);`,

    destructuring: `// Array destructuring
const [first, second, ...rest] = [10, 20, 30, 40];
console.log(first, second, rest);

// Object destructuring with rename and defaults
const user = { id: 1, name: 'Marco', country: 'US' };
const { id, name: userName, age = 30 } = user;
console.log(id, userName, age);

// Nested destructuring
const { address: { city = 'Unknown' } = {} } = user;
console.log(city);`,

    'default-parameters': `function createUser(name, role = 'guest', active = true) {
  return { name, role, active };
}

console.log(createUser('Marco'));
console.log(createUser('Alex', 'admin', false));`,

    'rest-parameters': `function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3, 4, 5));

function log(level, ...messages) {
  console.log(\`[\${level}]\`, ...messages);
}

log('info', 'Server started', 'port 3000');`,

    'spread-operator': `const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log(combined);

const defaults = { theme: 'dark', lang: 'en' };
const prefs = { lang: 'es', fontSize: 14 };
console.log({ ...defaults, ...prefs });

console.log(Math.max(...combined));`,

    'object-shorthand': `const name = 'Marco';
const role = 'engineer';

const user = {
  name,
  role,
  greet() {
    console.log(\`Hi, I'm \${this.name}\`);
  },
};

user.greet();`,

    'computed-properties': `const key = 'status';
const prefix = 'user';

const record = {
  [\`\${prefix}Id\`]: 42,
  [key]: 'active',
  [\`get\${prefix}Name\`]() {
    return 'Marco';
  },
};

console.log(record);`,

    classes: `class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(\`\${this.name} makes a sound\`);
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }

  speak() {
    console.log(\`\${this.name} barks\`);
  }
}

const dog = new Dog('Rex', 'Labrador');
dog.speak();`,

    promises: `function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) resolve({ id, name: 'Marco' });
      else reject(new Error('Invalid id'));
    }, 100);
  });
}

fetchUser(1)
  .then(user => console.log('Resolved:', user))
  .catch(err => console.error(err.message));`,

    symbol: `const id = Symbol('id');
const user = {
  name: 'Marco',
  [id]: 12345,
};

console.log(user.name);
console.log(user[id]);
console.log(Object.keys(user)); // symbol keys are hidden`,

    'iterators-generators': `function* idGenerator() {
  let id = 1;
  while (true) {
    yield id++;
  }
}

const gen = idGenerator();
console.log(gen.next().value);
console.log(gen.next().value);

const iterable = {
  *[Symbol.iterator]() {
    yield 'a';
    yield 'b';
    yield 'c';
  },
};

console.log([...iterable]);`,

    'for-of': `const colors = ['red', 'green', 'blue'];

for (const color of colors) {
  console.log(color);
}

const message = 'ES6';
for (const char of message) {
  process.stdout.write(char + ' ');
}
console.log();`,

    'map-set': `const map = new Map([
  ['name', 'Marco'],
  ['role', 'engineer'],
]);

map.set('lang', 'en');
console.log(map.get('name'));
console.log([...map.entries()]);

const set = new Set([1, 2, 2, 3, 3, 3]);
set.add(4);
console.log([...set]);`,

    'weakmap-weakset': `const wm = new WeakMap();
let obj = { id: 1 };
wm.set(obj, 'metadata');
console.log(wm.get(obj));

const ws = new WeakSet();
ws.add(obj);
console.log(ws.has(obj));

obj = null; // entries can be garbage-collected`,

    'proxy-reflect': `const target = { name: 'Marco', age: 30 };

const proxy = new Proxy(target, {
  get(obj, prop) {
    if (prop in obj) return Reflect.get(obj, prop);
    return \`\${String(prop)} not found\`;
  },
  set(obj, prop, value) {
    if (prop === 'age' && typeof value !== 'number') {
      throw new TypeError('Age must be a number');
    }
    return Reflect.set(obj, prop, value);
  },
});

console.log(proxy.name);
console.log(proxy.country);
proxy.age = 31;`,

    modules: `// Run from project root: node es2015/modules/example.mjs
import { add, VERSION } from './math.mjs';

console.log('Version:', VERSION);
console.log('2 + 3 =', add(2, 3));`,
  },

  es2016: {
    'array-includes': `const nums = [1, 2, 3, NaN];

console.log(nums.includes(2));
console.log(nums.includes(NaN)); // true (unlike indexOf)
console.log(nums.includes(5));`,

    'exponentiation-operator': `console.log(2 ** 3);
console.log(2 ** 10);

let n = 4;
n **= 2;
console.log(n);`,
  },

  es2017: {
    'async-await': `function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function loadProfile() {
  await delay(50);
  return { name: 'Marco', role: 'engineer' };
}

async function main() {
  try {
    const profile = await loadProfile();
    console.log(profile);
  } catch (err) {
    console.error(err);
  }
}

main();`,

    'object-values-entries': `const user = { name: 'Marco', role: 'engineer', active: true };

console.log(Object.values(user));
console.log(Object.entries(user));

for (const [key, value] of Object.entries(user)) {
  console.log(\`\${key}: \${value}\`);
}`,

    'string-padding': `const id = '42';

console.log(id.padStart(5, '0'));
console.log('hello'.padEnd(10, '.'));`,

    'trailing-commas': `function createPoint(
  x,
  y,
  z, // trailing comma is valid
) {
  return { x, y, z };
}

console.log(createPoint(1, 2, 3));`,
  },

  es2018: {
    'object-rest-spread': `const user = { id: 1, name: 'Marco', role: 'engineer', active: true };

const { id, ...profile } = user;
console.log(id, profile);

const updated = { ...user, role: 'lead', country: 'US' };
console.log(updated);`,

    'async-iteration': `async function* asyncRange(max) {
  for (let i = 1; i <= max; i++) {
    await new Promise(r => setTimeout(r, 20));
    yield i;
  }
}

(async () => {
  for await (const n of asyncRange(3)) {
    console.log(n);
  }
})();`,

    'promise-finally': `function fetchData(shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      shouldFail ? reject(new Error('fail')) : resolve('data');
    }, 50);
  });
}

fetchData(false)
  .then(console.log)
  .catch(console.error)
  .finally(() => console.log('Cleanup always runs'));`,

    'regexp-improvements': `// dotAll flag
const re = /foo.bar/s;
console.log(re.test('foo\\nbar'));

// named capture groups
const dateRe = /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/;
const match = '2026-01-15'.match(dateRe);
console.log(match.groups);

// lookbehind
const priceRe = /(?<=\\$)\\d+/;
console.log('$42'.match(priceRe));`,
  },

  es2019: {
    'array-flat-flatmap': `const nested = [1, [2, [3, 4]], 5];

console.log(nested.flat());
console.log(nested.flat(2));

const sentences = ['hello world', 'es6 refresher'];
console.log(sentences.flatMap(s => s.split(' ')));`,

    'object-from-entries': `const entries = [['name', 'Marco'], ['role', 'engineer']];
const user = Object.fromEntries(entries);
console.log(user);

const map = new Map([['a', 1], ['b', 2]]);
console.log(Object.fromEntries(map));`,

    'string-trim': `const text = '  hello  ';

console.log(text.trimStart());
console.log(text.trimEnd());
console.log(text.trim());`,

    'optional-catch-binding': `try {
  JSON.parse('{ invalid json');
} catch {
  console.log('Invalid JSON (no binding needed)');
}`,

    'symbol-description': `const sym = Symbol('userId');
console.log(sym.description);

const anon = Symbol();
console.log(anon.description); // undefined`,
  },

  es2020: {
    bigint: `const big = 9007199254740991n;
const bigger = big + 1n;

console.log(bigger);
console.log(typeof bigger);

// Cannot mix BigInt and Number without conversion
console.log(Number(bigger));`,

    'dynamic-import': `// Dynamic import() returns a Promise
const modulePath = './greeting.mjs';

import(modulePath).then(({ greet }) => {
  greet('Marco');
});`,

    'nullish-coalescing': `const config = {
  timeout: 0,
  retries: null,
  debug: false,
};

const timeout = config.timeout ?? 3000;
const retries = config.retries ?? 3;
const debug = config.debug ?? true;

console.log({ timeout, retries, debug });`,

    'optional-chaining': `const user = {
  name: 'Marco',
  address: { city: 'NYC' },
};

console.log(user?.name);
console.log(user?.phone?.number ?? 'no phone');
console.log(user?.address?.zip ?? 'no zip');`,

    'global-this': `console.log(globalThis === global);
console.log(typeof globalThis);`,

    'promise-all-settled': `const tasks = [
  Promise.resolve('ok'),
  Promise.reject(new Error('fail')),
  Promise.resolve('also ok'),
];

Promise.allSettled(tasks).then(results => {
  results.forEach(r => console.log(r.status, r.value ?? r.reason.message));
});`,

    'string-match-all': `const text = 'test1 test2 test3';
const re = /test\\d/g;

for (const match of text.matchAll(re)) {
  console.log(match[0], 'at index', match.index);
}`,
  },

  es2021: {
    'string-replace-all': `const text = 'foo bar foo baz foo';

console.log(text.replaceAll('foo', 'qux'));
console.log(text.replaceAll(/foo/g, 'qux'));`,

    'logical-assignment': `let a = null;
let b = 0;
let c = '';

a ||= 'default';
b &&= 5;
c ??= 'fallback';

console.log({ a, b, c });`,

    'numeric-separators': `const billion = 1_000_000_000;
const binary = 0b1010_0001;
const hex = 0xFF_EC_DE_5E;

console.log(billion, binary, hex);`,

    'promise-any': `const slow = new Promise(r => setTimeout(() => r('slow'), 200));
const fast = new Promise(r => setTimeout(() => r('fast'), 50));
const fail = Promise.reject(new Error('fail'));

Promise.any([slow, fast, fail]).then(console.log);`,
  },

  es2022: {
    'class-fields': `class Counter {
  count = 0;
  #secret = 42;

  increment() {
    this.count++;
    return this.#secret + this.count;
  }
}

const c = new Counter();
console.log(c.increment());`,

    'top-level-await': `// This file uses top-level await (requires ES module context)
const data = await Promise.resolve({ feature: 'top-level await', year: 2022 });
console.log(data);`,

    'array-at': `const items = ['a', 'b', 'c', 'd'];

console.log(items.at(0));
console.log(items.at(-1));
console.log(items.at(-2));`,

    'object-has-own': `const obj = { name: 'Marco' };

console.log(Object.hasOwn(obj, 'name'));
console.log(Object.hasOwn(obj, 'toString')); // false (inherited)`,

    'error-cause': `try {
  try {
    throw new Error('low-level failure');
  } catch (err) {
    throw new Error('operation failed', { cause: err });
  }
} catch (err) {
  console.log(err.message);
  console.log(err.cause.message);
}`,
  },

  es2023: {
    'array-find-last': `const logs = [
  { level: 'info', msg: 'start' },
  { level: 'error', msg: 'db down' },
  { level: 'info', msg: 'retry' },
  { level: 'error', msg: 'timeout' },
];

const lastError = logs.findLast(entry => entry.level === 'error');
const lastErrorIndex = logs.findLastIndex(entry => entry.level === 'error');

console.log(lastError, lastErrorIndex);`,

    'hashbang-grammar': `#!/usr/bin/env node
// Valid at the very top of a script file (Node treats this as a comment in modules)
console.log('Script with hashbang support');`,

    'weakmap-symbol-keys': `const symKey = Symbol('meta');
const wm = new WeakMap();

let obj = { id: 1 };
wm.set(obj, 'data');
wm.set(symKey, 'symbol metadata'); // symbol as WeakMap key

console.log(wm.get(obj));
console.log(wm.get(symKey));`,
  },

  es2024: {
    'object-group-by': `const inventory = [
  { type: 'fruit', name: 'apple' },
  { type: 'fruit', name: 'banana' },
  { type: 'veg', name: 'carrot' },
];

const grouped = Object.groupBy(inventory, item => item.type);
console.log(grouped);`,

    'promise-with-resolvers': `const { promise, resolve, reject } = Promise.withResolvers();

setTimeout(() => resolve('done'), 50);

promise.then(console.log).catch(console.error);`,

    'arraybuffer-transfer': `const buffer = new ArrayBuffer(8);
const view = new Uint8Array(buffer);
view[0] = 42;

if (typeof buffer.transfer === 'function') {
  const transferred = buffer.transfer();
  console.log(new Uint8Array(transferred)[0]);
} else {
  console.log('ArrayBuffer.transfer requires Node 22+');
}`,
  },

  es2025: {
    'iterator-helpers': `const nums = [1, 2, 3, 4, 5];

if (typeof Iterator !== 'undefined' && Iterator.prototype?.map) {
  const doubled = nums.values().map(x => x * 2).toArray();
  console.log(doubled);
} else {
  console.log('Iterator helpers require Node 22+');
}`,

    'set-methods': `const a = new Set([1, 2, 3]);
const b = new Set([3, 4, 5]);

if (typeof a.union === 'function') {
  console.log([...a.union(b)]);
  console.log([...a.intersection(b)]);
  console.log([...a.difference(b)]);
} else {
  console.log('Set methods require Node 22+');
}`,

    'import-attributes': `// Import attributes (formerly import assertions)
// import config from './config.json' with { type: 'json' };
console.log('Import attributes allow typed module imports (JSON, CSS, etc.)');`,

    'json-modules': `// JSON module imports with import attributes:
// import pkg from '../../package.json' with { type: 'json' };
console.log('JSON modules: import JSON files as ES modules');`,
  },
};

const extraFiles = {
  'es2015/modules/math.mjs': `export const VERSION = '1.0.0';
export function add(a, b) {
  return a + b;
}`,
  'es2020/dynamic-import/greeting.mjs': `export function greet(name) {
  console.log(\`Hello, \${name}!\`);
}`,
};

async function main() {
  for (const [version, versionFeatures] of Object.entries(features)) {
    for (const [slug, code] of Object.entries(versionFeatures)) {
      const dir = join(root, version, slug);
      await mkdir(dir, { recursive: true });

      const ext = slug === 'modules' ? 'example.mjs' : 'example.js';
      const header = `// ${version}/${slug} — ECMAScript feature example\n\n`;
      await writeFile(join(dir, ext), header + code + '\n');
    }
  }

  for (const [filePath, content] of Object.entries(extraFiles)) {
    const full = join(root, filePath);
    await mkdir(full.slice(0, full.lastIndexOf('/')), { recursive: true });
    await writeFile(full, content + '\n');
  }

  console.log('Generated all feature examples.');
}

main();
