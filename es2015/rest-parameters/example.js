// es2015/rest-parameters — ECMAScript feature example

function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3, 4, 5));

function log(level, ...messages) {
  console.log(`[${level}]`, ...messages);
}

log('info', 'Server started', 'port 3000');
