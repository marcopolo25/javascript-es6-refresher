// es2020/promise-all-settled — ECMAScript feature example

const tasks = [
  Promise.resolve('ok'),
  Promise.reject(new Error('fail')),
  Promise.resolve('also ok'),
];

Promise.allSettled(tasks).then(results => {
  results.forEach(r => console.log(r.status, r.value ?? r.reason.message));
});
