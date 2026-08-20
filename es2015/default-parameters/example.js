// es2015/default-parameters — ECMAScript feature example

function createUser(name, role = 'guest', active = true) {
  return { name, role, active };
}

console.log(createUser('Marco'));
console.log(createUser('Alex', 'admin', false));
