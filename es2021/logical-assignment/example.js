// es2021/logical-assignment — ECMAScript feature example

let a = null;
let b = 0;
let c = '';

a ||= 'default';
b &&= 5;
c ??= 'fallback';

console.log({ a, b, c });
