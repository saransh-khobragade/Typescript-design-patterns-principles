// Principle of Least Astonishment - avoid surprising behavior

function timeoutMs(seconds: number): number {
  return seconds * 1000;
}

console.log('5 seconds =>', timeoutMs(5), 'ms');

