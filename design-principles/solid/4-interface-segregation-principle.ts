// Interface Segregation Principle (ISP)
// Prefer small, specific interfaces over large, general ones

interface Printer {
  print(document: string): void;
}

interface Scanner {
  scan(): string;
}

class SimplePrinter implements Printer {
  print(document: string): void {
    console.log('Printing:', document);
  }
}

class AllInOne implements Printer, Scanner {
  print(document: string): void {
    console.log('AIO printing:', document);
  }
  scan(): string {
    return 'scanned-content';
  }
}

function printReport(device: Printer): void {
  device.print('Quarterly Report');
}

// Demo
printReport(new SimplePrinter());
printReport(new AllInOne());

