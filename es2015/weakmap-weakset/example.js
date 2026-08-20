// es2015/weakmap-weakset — ECMAScript feature example

const wm = new WeakMap();
let obj = { id: 1 };
wm.set(obj, 'metadata');
console.log(wm.get(obj));

const ws = new WeakSet();
ws.add(obj);
console.log(ws.has(obj));

obj = null; // entries can be garbage-collected
