// Open/Closed Principle (OCP)
// Open for extension, closed for modification

interface Shape {
  area(): number;
}

class Rectangle implements Shape {
  constructor(public width: number, public height: number) {}
  area(): number {
    return this.width * this.height;
  }
}

class Circle implements Shape {
  constructor(public radius: number) {}
  area(): number {
    return Math.PI * this.radius * this.radius;
  }
}

// New shapes can be added without changing totalArea
class Triangle implements Shape {
  constructor(public base: number, public height: number) {}
  area(): number {
    return 0.5 * this.base * this.height;
  }
}

function totalArea(shapes: Shape[]): number {
  return shapes.reduce((sum, s) => sum + s.area(), 0);
}

// Demo
const shapes: Shape[] = [
  new Rectangle(10, 5),
  new Circle(3),
  new Triangle(8, 4),
];
console.log('Total area =', totalArea(shapes).toFixed(2));

