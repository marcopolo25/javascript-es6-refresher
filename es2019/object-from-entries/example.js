// es2019/object-from-entries — ECMAScript feature example

const entries = [['name', 'Marco'], ['role', 'engineer']];
const user = Object.fromEntries(entries);
console.log(user);

const map = new Map([['a', 1], ['b', 2]]);
console.log(Object.fromEntries(map));
