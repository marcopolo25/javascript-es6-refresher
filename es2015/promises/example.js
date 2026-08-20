// es2015/promises — ECMAScript feature example

function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) resolve({ id, name: 'Marco' });
      else reject(new Error('Invalid id'));
    }, 100);
  });
}

fetchUser(1)
  .then(user => console.log('Resolved:', user))
  .catch(err => console.error(err.message));
