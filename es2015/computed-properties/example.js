// es2015/computed-properties — ECMAScript feature example

const key = 'status';
const prefix = 'user';

const record = {
  [`${prefix}Id`]: 42,
  [key]: 'active',
  [`get${prefix}Name`]() {
    return 'Marco';
  },
};

console.log(record);
