// es2024/object-group-by — ECMAScript feature example

const inventory = [
  { type: 'fruit', name: 'apple' },
  { type: 'fruit', name: 'banana' },
  { type: 'veg', name: 'carrot' },
];

const grouped = Object.groupBy(inventory, item => item.type);
console.log(grouped);
