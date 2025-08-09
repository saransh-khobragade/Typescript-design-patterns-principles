// Composition example

class LineItem {
  constructor(public name: string, public price: number, public qty: number) {}
  total(): number { return this.price * this.qty; }
}

class PricingService {
  subtotal(items: LineItem[]): number {
    return items.reduce((s, i) => s + i.total(), 0);
  }
}

class Order {
  private items: LineItem[] = [];
  constructor(private pricing: PricingService) {}
  add(item: LineItem): void { this.items.push(item); }
  total(): number { return this.pricing.subtotal(this.items); }
}

const order = new Order(new PricingService());
order.add(new LineItem('Book', 10, 2));
order.add(new LineItem('Pen', 1, 3));
console.log('order total=', order.total());

