// Composition over Inheritance

type Behavior = { act(): void };

function CanQuack(): Behavior {
  return { act: () => console.log('Quack!') };
}

function CanFly(): Behavior {
  return { act: () => console.log('Flap flap') };
}

function compose(name: string, ...behaviors: Behavior[]) {
  return {
    name,
    actAll: () => behaviors.forEach(b => b.act()),
  };
}

const duck = compose('Duck', CanQuack(), CanFly());
duck.actAll();

