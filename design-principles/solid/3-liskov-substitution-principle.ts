// Liskov Substitution Principle (LSP)
// Subtypes must be substitutable for their base types

// Bad classic example is Square extends Rectangle; here we avoid the pitfall by using a shared abstraction

interface HasArea {
  area(): number;
}

class RectangleLSP implements HasArea {
  constructor(public width: number, public height: number) {}
  area(): number {
    return this.width * this.height;
  }
}

class SquareLSP implements HasArea {
  constructor(public side: number) {}
  area(): number {
    return this.side * this.side;
  }
}

function printArea(shape: HasArea): void {
  console.log('Area =', shape.area());
}

// Demo: both can be used wherever HasArea is expected
printArea(new RectangleLSP(4, 3));
printArea(new SquareLSP(5));

