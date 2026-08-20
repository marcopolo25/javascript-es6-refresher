// es2022/error-cause — ECMAScript feature example

try {
  try {
    throw new Error('low-level failure');
  } catch (err) {
    throw new Error('operation failed', { cause: err });
  }
} catch (err) {
  console.log(err.message);
  console.log(err.cause.message);
}
