// es2021/string-replace-all — ECMAScript feature example

const text = 'foo bar foo baz foo';

console.log(text.replaceAll('foo', 'qux'));
console.log(text.replaceAll(/foo/g, 'qux'));
