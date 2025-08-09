// Tell, Don’t Ask

class CartItem {
  constructor(public name: string, public price: number, public quantity: number) {}
  total(): number { return this.price * this.quantity; }
}

class Cart {
  private items: CartItem[] = [];
  add(item: CartItem): void { this.items.push(item); }
  total(): number { return this.items.reduce((s, i) => s + i.total(), 0); }
  applyPercentageDiscount(percent: number): void {
    this.items = this.items.map(i => new CartItem(i.name, i.price * (1 - percent / 100), i.quantity));
  }
}

const cart = new Cart();
cart.add(new CartItem('Book', 10, 2));
cart.applyPercentageDiscount(10);
console.log('Total =', cart.total());

