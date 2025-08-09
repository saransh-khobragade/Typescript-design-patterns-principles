// Hexagonal Architecture (Ports & Adapters) - tiny demo

interface NotifierPort {
  notify(recipient: string, message: string): Promise<void>;
}

class WelcomeService {
  constructor(private readonly notifier: NotifierPort) {}
  async welcome(recipient: string) {
    await this.notifier.notify(recipient, 'Welcome!');
  }
}

class ConsoleNotifierAdapter implements NotifierPort {
  async notify(recipient: string, message: string): Promise<void> {
    console.log(`[Notify] to=${recipient} msg=${message}`);
  }
}

async function run() {
  const service = new WelcomeService(new ConsoleNotifierAdapter());
  await service.welcome('alice@example.com');
}

run();

