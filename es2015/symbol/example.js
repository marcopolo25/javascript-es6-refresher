// es2015/symbol — ECMAScript feature example

const id = Symbol('id');
const user = {
  name: 'Marco',
  [id]: 12345,
};

console.log(user.name);
console.log(user[id]);
console.log(Object.keys(user)); // symbol keys are hidden
