// es2015/arrow-functions — ECMAScript feature example

// Concise syntax; lexical 'this'
const add = (a, b) => a + b;
const square = x => x * x;
const greet = name => console.log(`Hello, ${name}`);

const timer = {
  seconds: 0,
  start() {
    setInterval(() => {
      this.seconds++;
      console.log(this.seconds);
    }, 1000);
  },
};

console.log(add(2, 3), square(4));
greet('Marco');
