// es2016/array-includes — ECMAScript feature example

const nums = [1, 2, 3, NaN];

console.log(nums.includes(2));
console.log(nums.includes(NaN)); // true (unlike indexOf)
console.log(nums.includes(5));
