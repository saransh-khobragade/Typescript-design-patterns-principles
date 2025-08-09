// Encapsulation - hide internals behind a stable interface

class BankAccount {
  #balance: number;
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

const acc = new BankAccount(100);
acc.deposit(50);
acc.withdraw(25);
console.log('Balance =', acc.balance);

