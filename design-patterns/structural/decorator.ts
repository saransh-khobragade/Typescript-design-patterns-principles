// Decorator

interface Notifier {
  send(message: string): void;
}

class BasicNotifier implements Notifier {
  send(message: string): void { console.log('Notify:', message); }
}

class NotifierDecorator implements Notifier {
  constructor(protected wrappee: Notifier) {}
  send(message: string): void { this.wrappee.send(message); }
}

class SlackDecorator extends NotifierDecorator {
  send(message: string): void {
    super.send(message);
    console.log('Also Slack:', message);
  }
}

class SmsDecorator extends NotifierDecorator {
  send(message: string): void {
    super.send(message);
    console.log('Also SMS:', message);
  }
}

const notifier = new SmsDecorator(new SlackDecorator(new BasicNotifier()));
notifier.send('Hello');

