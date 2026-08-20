// es2020/dynamic-import — ECMAScript feature example

// Dynamic import() returns a Promise
const modulePath = './greeting.mjs';

import(modulePath).then(({ greet }) => {
  greet('Marco');
});
