// Access modifiers: public, protected, private, readonly

class Person {
  public name: string;
  protected yearOfBirth: number;
  private ssn: string;
  readonly id: string;

  constructor(name: string, yearOfBirth: number, ssn: string, id: string) {
    this.name = name;
    this.yearOfBirth = yearOfBirth;
    this.ssn = ssn;
    this.id = id;
  }

  protected age(currentYear: number): number {
    return currentYear - this.yearOfBirth;
  }
}

class Employee extends Person {
  describe(currentYear: number): void {
    console.log(`${this.name} is ${this.age(currentYear)} years old (id=${this.id}).`);
  }
}

new Employee('Bob', 1990, 'secret-ssn', 'EMP-1').describe(2025);

