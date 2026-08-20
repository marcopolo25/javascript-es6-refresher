// es2015/destructuring — ECMAScript feature example

// Array destructuring
const [first, second, ...rest] = [10, 20, 30, 40];
console.log(first, second, rest);

// Object destructuring with rename and defaults
const user = { id: 1, name: 'Marco', country: 'US' };
const { id, name: userName, age = 30 } = user;
console.log(id, userName, age);

// Nested destructuring
const { address: { city = 'Unknown' } = {} } = user;
console.log(city);
