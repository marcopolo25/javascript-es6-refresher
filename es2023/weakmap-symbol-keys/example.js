// es2023/weakmap-symbol-keys — ECMAScript feature example

const symKey = Symbol('meta');
const wm = new WeakMap();

let obj = { id: 1 };
wm.set(obj, 'data');
wm.set(symKey, 'symbol metadata'); // symbol as WeakMap key

console.log(wm.get(obj));
console.log(wm.get(symKey));
