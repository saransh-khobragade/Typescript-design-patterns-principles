// High Cohesion & Low Coupling

interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(`[LOG] ${message}`);
  }
}

class EmailService {
  constructor(private readonly logger: Logger) {}
  send(to: string, subject: string, body: string): void {
    this.logger.log(`Email to ${to}: ${subject}`);
  }
}

new EmailService(new ConsoleLogger()).send('bob@example.com', 'Hello', 'Welcome!');

