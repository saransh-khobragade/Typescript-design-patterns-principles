// Command

interface Command {
  execute(): void;
}

class Light {
  on(): void { console.log('Light on'); }
  off(): void { console.log('Light off'); }
}

class LightOnCommand implements Command {
  constructor(private light: Light) {}
  execute(): void { this.light.on(); }
}

class LightOffCommand implements Command {
  constructor(private light: Light) {}
  execute(): void { this.light.off(); }
}

class RemoteControl {
  private history: Command[] = [];
  press(cmd: Command) { cmd.execute(); this.history.push(cmd); }
}

const remote = new RemoteControl();
const light = new Light();
remote.press(new LightOnCommand(light));
remote.press(new LightOffCommand(light));

