// Abstract Factory

interface Button { render(): void }
interface Checkbox { render(): void }

class WinButton implements Button { render(): void { console.log('Render Windows Button'); } }
class MacButton implements Button { render(): void { console.log('Render Mac Button'); } }
class WinCheckbox implements Checkbox { render(): void { console.log('Render Windows Checkbox'); } }
class MacCheckbox implements Checkbox { render(): void { console.log('Render Mac Checkbox'); } }

interface GUIFactory { createButton(): Button; createCheckbox(): Checkbox }

class WinFactory implements GUIFactory {
  createButton(): Button { return new WinButton() }
  createCheckbox(): Checkbox { return new WinCheckbox() }
}

class MacFactory implements GUIFactory {
  createButton(): Button { return new MacButton() }
  createCheckbox(): Checkbox { return new MacCheckbox() }
}

function app(factory: GUIFactory) {
  const btn = factory.createButton();
  const chk = factory.createCheckbox();
  btn.render();
  chk.render();
}

app(new WinFactory());
app(new MacFactory());

