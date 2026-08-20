// es2020/optional-chaining — ECMAScript feature example

const user = {
  name: 'Marco',
  address: { city: 'NYC' },
};

console.log(user?.name);
console.log(user?.phone?.number ?? 'no phone');
console.log(user?.address?.zip ?? 'no zip');
