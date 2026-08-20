// es2015/object-shorthand — ECMAScript feature example

const name = 'Marco';
const role = 'engineer';

const user = {
  name,
  role,
  greet() {
    console.log(`Hi, I'm ${this.name}`);
  },
};

user.greet();
