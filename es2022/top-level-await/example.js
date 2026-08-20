// es2022/top-level-await — ECMAScript feature example

// This file uses top-level await (requires ES module context)
const data = await Promise.resolve({ feature: 'top-level await', year: 2022 });
console.log(data);
