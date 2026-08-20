// es2022/object-has-own — ECMAScript feature example

const obj = { name: 'Marco' };

console.log(Object.hasOwn(obj, 'name'));
console.log(Object.hasOwn(obj, 'toString')); // false (inherited)
