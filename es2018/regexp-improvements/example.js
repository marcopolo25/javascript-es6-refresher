// es2018/regexp-improvements — ECMAScript feature example

// dotAll flag
const re = /foo.bar/s;
console.log(re.test('foo\nbar'));

// named capture groups
const dateRe = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/;
const match = '2026-01-15'.match(dateRe);
console.log(match.groups);

// lookbehind
const priceRe = /(?<=\$)\d+/;
console.log('$42'.match(priceRe));
