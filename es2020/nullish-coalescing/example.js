// es2020/nullish-coalescing — ECMAScript feature example

const config = {
  timeout: 0,
  retries: null,
  debug: false,
};

const timeout = config.timeout ?? 3000;
const retries = config.retries ?? 3;
const debug = config.debug ?? true;

console.log({ timeout, retries, debug });
