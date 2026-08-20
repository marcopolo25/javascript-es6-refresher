// es2018/promise-finally — ECMAScript feature example

function fetchData(shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      shouldFail ? reject(new Error('fail')) : resolve('data');
    }, 50);
  });
}

fetchData(false)
  .then(console.log)
  .catch(console.error)
  .finally(() => console.log('Cleanup always runs'));
