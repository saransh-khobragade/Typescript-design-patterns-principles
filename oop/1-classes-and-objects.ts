// Classes and Objects

class Point {
  constructor(public x: number, public y: number) {}

  distanceFromOrigin(): number {
    return Math.hypot(this.x, this.y);
  }

  translate(dx: number, dy: number): void {
    this.x += dx;
    this.y += dy;
  }

  static origin(): Point {
    return new Point(0, 0);
  }
}

const p = new Point(3, 4);
console.log('d=', p.distanceFromOrigin());
p.translate(1, -2);
console.log('p=', p.x, p.y);
console.log('origin=', Point.origin());

