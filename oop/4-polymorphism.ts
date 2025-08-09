// Polymorphism via interfaces

interface Shape {
  area(): number;
}

class Rectangle implements Shape {
  constructor(public width: number, public height: number) {}
  area(): number { return this.width * this.height; }
}

class Circle implements Shape {
  constructor(public radius: number) {}
  area(): number { return Math.PI * this.radius * this.radius; }
}

function totalArea(shapes: Shape[]): number {
  return shapes.reduce((s, sh) => s + sh.area(), 0);
}

console.log('total=', totalArea([new Rectangle(3, 4), new Circle(2)]).toFixed(2));

