// es2015/proxy-reflect — ECMAScript feature example

const target = { name: 'Marco', age: 30 };

const proxy = new Proxy(target, {
  get(obj, prop) {
    if (prop in obj) return Reflect.get(obj, prop);
    return `${String(prop)} not found`;
  },
  set(obj, prop, value) {
    if (prop === 'age' && typeof value !== 'number') {
      throw new TypeError('Age must be a number');
    }
    return Reflect.set(obj, prop, value);
  },
});

console.log(proxy.name);
console.log(proxy.country);
proxy.age = 31;
