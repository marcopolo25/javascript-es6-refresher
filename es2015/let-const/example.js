// es2015/let-const — ECMAScript feature example

// Block-scoped variable declarations
let count = 0;
count = 1;

const PI = 3.14159;
// PI = 4; // TypeError

if (true) {
  let blockScoped = 'only in this block';
  console.log(blockScoped);
}
console.log({ count, PI });
