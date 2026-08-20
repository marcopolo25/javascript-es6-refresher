// es2015/for-of — ECMAScript feature example

const colors = ['red', 'green', 'blue'];

for (const color of colors) {
  console.log(color);
}

const message = 'ES6';
for (const char of message) {
  process.stdout.write(char + ' ');
}
console.log();
