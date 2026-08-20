// es2015/spread-operator — ECMAScript feature example

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log(combined);

const defaults = { theme: 'dark', lang: 'en' };
const prefs = { lang: 'es', fontSize: 14 };
console.log({ ...defaults, ...prefs });

console.log(Math.max(...combined));
