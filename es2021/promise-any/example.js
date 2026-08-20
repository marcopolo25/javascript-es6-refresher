// es2021/promise-any — ECMAScript feature example

const slow = new Promise(r => setTimeout(() => r('slow'), 200));
const fast = new Promise(r => setTimeout(() => r('fast'), 50));
const fail = Promise.reject(new Error('fail'));

Promise.any([slow, fast, fail]).then(console.log);
