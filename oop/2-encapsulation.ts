// Encapsulation with private fields and getters/setters

class Account {
  #balance = 0;
  constructor(initial: number = 0) {
    this.#balance = initial;
  }
  deposit(amount: number): void {
    if (amount <= 0) throw new Error('amount must be positive');
    this.#balance += amount;
  }
  withdraw(amount: number): void {
    if (amount <= 0 || amount > this.#balance) throw new Error('invalid amount');
    this.#balance -= amount;
  }
  get balance(): number {
    return this.#balance;
  }
}

const a = new Account(50);
a.deposit(25);
console.log('balance=', a.balance);

