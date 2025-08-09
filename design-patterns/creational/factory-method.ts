// Factory Method

abstract class Logger {
  abstract log(message: string): void;
}

class ConsoleLogger extends Logger {
  log(message: string): void { console.log('[Console]', message); }
}

class FileLogger extends Logger {
  log(message: string): void { console.log('[File]', message); }
}

abstract class LoggerCreator {
  abstract createLogger(): Logger;
  doLog(message: string): void {
    const logger = this.createLogger();
    logger.log(message);
  }
}

class ConsoleLoggerCreator extends LoggerCreator {
  createLogger(): Logger { return new ConsoleLogger(); }
}

class FileLoggerCreator extends LoggerCreator {
  createLogger(): Logger { return new FileLogger(); }
}

new ConsoleLoggerCreator().doLog('Hello');
new FileLoggerCreator().doLog('World');

