// Separation of Concerns - split responsibilities

interface UserRepo {
  findById(id: string): Promise<{ id: string; name: string } | null>;
}

class InMemoryUserRepo implements UserRepo {
  private readonly store = new Map<string, { id: string; name: string }>([
    ['1', { id: '1', name: 'Alice' }],
  ]);
  async findById(id: string) {
    return this.store.get(id) ?? null;
  }
}

class UserService {
  constructor(private readonly repo: UserRepo) {}
  async getDisplayName(id: string): Promise<string> {
    const user = await this.repo.findById(id);
    return user ? user.name.toUpperCase() : 'UNKNOWN';
  }
}

async function showUser(id: string, service: UserService) {
  console.log('User:', await service.getDisplayName(id));
}

showUser('1', new UserService(new InMemoryUserRepo()));

