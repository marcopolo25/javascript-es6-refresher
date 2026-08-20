// es2018/object-rest-spread — ECMAScript feature example

const user = { id: 1, name: 'Marco', role: 'engineer', active: true };

const { id, ...profile } = user;
console.log(id, profile);

const updated = { ...user, role: 'lead', country: 'US' };
console.log(updated);
