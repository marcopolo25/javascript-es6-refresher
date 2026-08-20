// es2017/object-values-entries — ECMAScript feature example

const user = { name: 'Marco', role: 'engineer', active: true };

console.log(Object.values(user));
console.log(Object.entries(user));

for (const [key, value] of Object.entries(user)) {
  console.log(`${key}: ${value}`);
}
