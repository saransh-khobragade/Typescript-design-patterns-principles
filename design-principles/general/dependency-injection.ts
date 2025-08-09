// Dependency Injection (DI)

interface UserRepository {
  getUserName(id: string): Promise<string | null>;
}

class InMemoryUserRepository implements UserRepository {
  private readonly data = new Map([['1', 'Alice']]);
  async getUserName(id: string) { return this.data.get(id) ?? null; }
}

class UserGreetingService {
  constructor(private readonly repo: UserRepository) {}
  async greet(id: string): Promise<string> {
    const name = await this.repo.getUserName(id);
    return name ? `Hello, ${name}` : 'Hello, guest';
  }
}

async function main() {
  const repo = new InMemoryUserRepository();
  const service = new UserGreetingService(repo);
  console.log(await service.greet('1'));
}

main();

