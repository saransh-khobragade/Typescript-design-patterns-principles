// Getters and Setters

class Temperature {
  private celsius: number = 0;

  get inCelsius(): number {
    return this.celsius;
  }

  set inCelsius(value: number) {
    if (value < -273.15) throw new Error('below absolute zero');
    this.celsius = value;
  }

  get inFahrenheit(): number {
    return this.celsius * 9 / 5 + 32;
  }
}

const t = new Temperature();
t.inCelsius = 25;
console.log('C=', t.inCelsius, 'F=', t.inFahrenheit);

