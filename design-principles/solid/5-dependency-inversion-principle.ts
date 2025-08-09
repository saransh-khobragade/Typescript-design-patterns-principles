// Dependency Inversion Principle (DIP)
// High-level modules depend on abstractions, not on low-level details

interface MessageSender {
  send(message: string): void;
}

class EmailSender implements MessageSender {
  send(message: string): void {
    console.log('Email:', message);
  }
}

class SmsSender implements MessageSender {
  send(message: string): void {
    console.log('SMS:', message);
  }
}

class NotificationService {
  constructor(private readonly sender: MessageSender) {}
  notify(user: string, content: string): void {
    this.sender.send(`To ${user}: ${content}`);
  }
}

// Demo: we can swap the sender without changing NotificationService
new NotificationService(new EmailSender()).notify('alice@example.com', 'Welcome!');
new NotificationService(new SmsSender()).notify('+1234567890', 'Your OTP is 1234');

