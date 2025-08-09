// Immutability - prefer immutable data

class Money {
  constructor(public readonly amount: number, public readonly currency: string = 'USD') {}
  add(other: Money): Money {
    if (this.currency !== other.currency) throw new Error('currency mismatch');
    return new Money(this.amount + other.amount, this.currency);
  }
}

const m1 = new Money(10);
const m2 = new Money(5);
const m3 = m1.add(m2);
console.log(m1.amount, '+', m2.amount, '=', m3.amount);

