// es2024/promise-with-resolvers — ECMAScript feature example

const { promise, resolve, reject } = Promise.withResolvers();

setTimeout(() => resolve('done'), 50);

promise.then(console.log).catch(console.error);
