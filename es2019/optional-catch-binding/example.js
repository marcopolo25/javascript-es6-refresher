// es2019/optional-catch-binding — ECMAScript feature example

try {
  JSON.parse('{ invalid json');
} catch {
  console.log('Invalid JSON (no binding needed)');
}
