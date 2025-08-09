// Facade

class AuthService {
  login(user: string, pass: string): boolean { return user === 'admin' && pass === 'secret'; }
}
class PaymentService {
  charge(amount: number): boolean { console.log('Charged', amount); return true; }
}
class ShippingService {
  ship(address: string): void { console.log('Shipped to', address); }
}

class OrderFacade {
  constructor(
    private auth = new AuthService(),
    private pay = new PaymentService(),
    private shipSvc = new ShippingService(),
  ) {}

  placeOrder(user: string, pass: string, amount: number, address: string): void {
    if (!this.auth.login(user, pass)) throw new Error('Auth failed');
    if (!this.pay.charge(amount)) throw new Error('Payment failed');
    this.shipSvc.ship(address);
  }
}

new OrderFacade().placeOrder('admin', 'secret', 100, '123 Main St');

