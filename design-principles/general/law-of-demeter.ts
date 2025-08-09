// Law of Demeter - talk to friends, not strangers

class Address {
  constructor(public city: string) {}
}

class Customer {
  constructor(private address: Address) {}
  getCity(): string {
    return this.address.city;
  }
}

class Order {
  constructor(private customer: Customer) {}
  getShippingCity(): string {
    return this.customer.getCity();
  }
}

console.log(new Order(new Customer(new Address('Paris'))).getShippingCity());

