// es2015/modules — ECMAScript feature example

// Run from project root: node es2015/modules/example.mjs
import { add, VERSION } from './math.mjs';

console.log('Version:', VERSION);
console.log('2 + 3 =', add(2, 3));
