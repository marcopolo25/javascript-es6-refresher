// es2022/class-fields — ECMAScript feature example

class Counter {
  count = 0;
  #secret = 42;

  increment() {
    this.count++;
    return this.#secret + this.count;
  }
}

const c = new Counter();
console.log(c.increment());
