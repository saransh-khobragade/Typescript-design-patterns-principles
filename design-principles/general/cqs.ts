// Command-Query Separation (CQS)

class Counter {
  private value = 0;
  increment(): void { this.value += 1; }
  getValue(): number { return this.value; }
}

const c = new Counter();
console.log('value =', c.getValue());
c.increment();
console.log('value =', c.getValue());

