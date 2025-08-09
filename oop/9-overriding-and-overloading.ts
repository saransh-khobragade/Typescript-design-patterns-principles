// Method overriding and function overloading (signatures)

class Printer {
  print(value: unknown): void { console.log('Base print:', value); }
}

class JsonPrinter extends Printer {
  print(value: unknown): void { console.log('JSON:', JSON.stringify(value)); }
}

function format(input: number): string;
function format(input: Date): string;
function format(input: number | Date): string {
  if (typeof input === 'number') return input.toFixed(2);
  return input.toISOString();
}

new Printer().print('hello');
new JsonPrinter().print({ a: 1 });
console.log(format(3.14159));
console.log(format(new Date('2020-01-01T00:00:00Z')));

