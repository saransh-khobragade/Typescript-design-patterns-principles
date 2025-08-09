// Singleton

class AppConfig {
  private static instance: AppConfig | null = null;
  private constructor(public readonly env: string) {}
  static getInstance(): AppConfig {
    if (!AppConfig.instance) {
      AppConfig.instance = new AppConfig('production');
    }
    return AppConfig.instance;
  }
}

const a = AppConfig.getInstance();
const b = AppConfig.getInstance();
console.log('same instance?', a === b);

