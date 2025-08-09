// Adapter

interface PaymentProcessor {
  pay(amountCents: number): void;
}

class LegacyBillingSystem {
  process(amountDollars: number): void {
    console.log('Legacy billing processed $' + amountDollars.toFixed(2));
  }
}

class LegacyBillingAdapter implements PaymentProcessor {
  constructor(private legacy: LegacyBillingSystem) {}
  pay(amountCents: number): void {
    this.legacy.process(amountCents / 100);
  }
}

const processor: PaymentProcessor = new LegacyBillingAdapter(new LegacyBillingSystem());
processor.pay(1299);

