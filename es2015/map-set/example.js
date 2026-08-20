// es2015/map-set — ECMAScript feature example

const map = new Map([
  ['name', 'Marco'],
  ['role', 'engineer'],
]);

map.set('lang', 'en');
console.log(map.get('name'));
console.log([...map.entries()]);

const set = new Set([1, 2, 2, 3, 3, 3]);
set.add(4);
console.log([...set]);
