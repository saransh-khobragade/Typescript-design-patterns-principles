// DRY - Don’t Repeat Yourself

function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
}

const items = [
  { name: 'Book', price: 12.5 },
  { name: 'Pen', price: 1.25 },
];

for (const item of items) {
  console.log(`${item.name}: ${formatCurrency(item.price)}`);
}

