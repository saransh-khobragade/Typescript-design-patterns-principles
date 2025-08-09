// Template Method

abstract class DataProcessor {
  process(): void {
    this.load();
    this.transform();
    this.save();
  }
  protected abstract load(): void;
  protected abstract transform(): void;
  protected abstract save(): void;
}

class CsvProcessor extends DataProcessor {
  protected load(): void { console.log('Load CSV'); }
  protected transform(): void { console.log('Parse and clean CSV'); }
  protected save(): void { console.log('Save CSV results'); }
}

class JsonProcessor extends DataProcessor {
  protected load(): void { console.log('Load JSON'); }
  protected transform(): void { console.log('Normalize JSON'); }
  protected save(): void { console.log('Save JSON results'); }
}

new CsvProcessor().process();
new JsonProcessor().process();

