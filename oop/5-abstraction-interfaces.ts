// Abstraction with interfaces

interface Repository<T> {
  save(entity: T): void;
  findAll(): T[];
}

class InMemoryRepository<T> implements Repository<T> {
  private store: T[] = [];
  save(entity: T): void { this.store.push(entity); }
  findAll(): T[] { return [...this.store]; }
}

type User = { id: string; name: string };
const repo: Repository<User> = new InMemoryRepository<User>();
repo.save({ id: '1', name: 'Alice' });
console.log(repo.findAll());

