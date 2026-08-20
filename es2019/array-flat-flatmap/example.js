// es2019/array-flat-flatmap — ECMAScript feature example

const nested = [1, [2, [3, 4]], 5];

console.log(nested.flat());
console.log(nested.flat(2));

const sentences = ['hello world', 'es6 refresher'];
console.log(sentences.flatMap(s => s.split(' ')));
