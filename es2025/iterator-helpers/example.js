// es2025/iterator-helpers — ECMAScript feature example

const nums = [1, 2, 3, 4, 5];

if (typeof Iterator !== 'undefined' && Iterator.prototype?.map) {
  const doubled = nums.values().map(x => x * 2).toArray();
  console.log(doubled);
} else {
  console.log('Iterator helpers require Node 22+');
}
