// Observer

type Observer<T> = (value: T) => void;

class Subject<T> {
  private observers: Set<Observer<T>> = new Set();
  subscribe(obs: Observer<T>): () => void {
    this.observers.add(obs);
    return () => this.observers.delete(obs);
  }
  next(value: T): void {
    for (const obs of this.observers) obs(value);
  }
}

const subject = new Subject<number>();
const unsub = subject.subscribe(v => console.log('A:', v));
subject.subscribe(v => console.log('B:', v));
subject.next(1);
unsub();
subject.next(2);

