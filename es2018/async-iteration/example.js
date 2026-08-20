// es2018/async-iteration — ECMAScript feature example

async function* asyncRange(max) {
  for (let i = 1; i <= max; i++) {
    await new Promise(r => setTimeout(r, 20));
    yield i;
  }
}

(async () => {
  for await (const n of asyncRange(3)) {
    console.log(n);
  }
})();
