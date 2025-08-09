// Single Level of Abstraction (SLAP)

function processOrder(orderId: string): void {
  const order = loadOrder(orderId);
  validateOrder(order);
  const total = calculateTotal(order);
  persist(order, total);
  notify(order, total);
}

type Order = { id: string; items: { price: number; qty: number }[] };

function loadOrder(id: string): Order {
  return { id, items: [{ price: 10, qty: 2 }, { price: 5, qty: 1 }] };
}

function validateOrder(order: Order): void {
  if (order.items.length === 0) throw new Error('empty order');
}

function calculateTotal(order: Order): number {
  return order.items.reduce((s, i) => s + i.price * i.qty, 0);
}

function persist(order: Order, total: number): void {
  console.log('Persisted', order.id, 'total', total);
}

function notify(order: Order, total: number): void {
  console.log('Email sent for', order.id, 'total', total);
}

processOrder('O-1');

