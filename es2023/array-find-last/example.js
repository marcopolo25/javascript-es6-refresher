// es2023/array-find-last — ECMAScript feature example

const logs = [
  { level: 'info', msg: 'start' },
  { level: 'error', msg: 'db down' },
  { level: 'info', msg: 'retry' },
  { level: 'error', msg: 'timeout' },
];

const lastError = logs.findLast(entry => entry.level === 'error');
const lastErrorIndex = logs.findLastIndex(entry => entry.level === 'error');

console.log(lastError, lastErrorIndex);
