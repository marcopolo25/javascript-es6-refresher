// es2020/bigint — ECMAScript feature example

const big = 9007199254740991n;
const bigger = big + 1n;

console.log(bigger);
console.log(typeof bigger);

// Cannot mix BigInt and Number without conversion
console.log(Number(bigger));
