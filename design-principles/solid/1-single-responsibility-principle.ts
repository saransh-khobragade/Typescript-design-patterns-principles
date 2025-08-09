// Single Responsibility Principle (SRP)
// Each class has one reason to change

class InvoiceItem {
  constructor(public description: string, public price: number, public quantity: number) {}
  getTotal(): number {
    return this.price * this.quantity;
  }
}

class Invoice {
  private readonly items: InvoiceItem[] = [];

  addItem(item: InvoiceItem): void {
    this.items.push(item);
  }

  getTotal(): number {
    return this.items.reduce((sum, item) => sum + item.getTotal(), 0);
  }

  getItems(): ReadonlyArray<InvoiceItem> {
    return this.items;
  }
}

// Separate printing (presentation) concern
class InvoicePrinter {
  print(invoice: Invoice): void {
    console.log('Invoice:');
    for (const item of invoice.getItems()) {
      console.log(`- ${item.description}: ${item.quantity} x $${item.price} = $${item.getTotal()}`);
    }
    console.log(`Total: $${invoice.getTotal()}`);
  }
}

// Demo
const invoice = new Invoice();
invoice.addItem(new InvoiceItem('Notebook', 5, 2));
invoice.addItem(new InvoiceItem('Pencil', 1, 3));
new InvoicePrinter().print(invoice);

