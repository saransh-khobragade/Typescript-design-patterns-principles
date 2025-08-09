// Abstraction with abstract classes

abstract class Vehicle {
  constructor(public brand: string) {}
  abstract move(): void;
  info(): void { console.log(`Vehicle: ${this.brand}`); }
}

class Car extends Vehicle {
  move(): void { console.log(`${this.brand} car drives.`); }
}

class Bike extends Vehicle {
  move(): void { console.log(`${this.brand} bike rides.`); }
}

new Car('Tesla').move();
new Bike('Yamaha').move();

