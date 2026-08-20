// es2019/symbol-description — ECMAScript feature example

const sym = Symbol('userId');
console.log(sym.description);

const anon = Symbol();
console.log(anon.description); // undefined
