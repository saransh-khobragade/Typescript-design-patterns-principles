// Generics

function identity<T>(value: T): T { return value; }

class Box<T> {
  constructor(private value: T) {}
  get(): T { return this.value; }
}

interface HasId { id: string }
function getIds<T extends HasId>(arr: T[]): string[] { return arr.map(x => x.id); }

console.log(identity<number>(42));
console.log(new Box('hello').get());
console.log(getIds([{ id: 'a' }, { id: 'b' }]));

