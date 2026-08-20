// es2020/string-match-all — ECMAScript feature example

const text = 'test1 test2 test3';
const re = /test\d/g;

for (const match of text.matchAll(re)) {
  console.log(match[0], 'at index', match.index);
}
