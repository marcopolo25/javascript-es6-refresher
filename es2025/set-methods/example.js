// es2025/set-methods — ECMAScript feature example

const a = new Set([1, 2, 3]);
const b = new Set([3, 4, 5]);

if (typeof a.union === 'function') {
  console.log([...a.union(b)]);
  console.log([...a.intersection(b)]);
  console.log([...a.difference(b)]);
} else {
  console.log('Set methods require Node 22+');
}
