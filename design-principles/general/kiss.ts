// KISS - Keep It Simple, Stupid

function fizzBuzz(n: number): string[] {
  const out: string[] = [];
  for (let i = 1; i <= n; i++) {
    const token = (i % 15 === 0) ? 'FizzBuzz' : (i % 3 === 0) ? 'Fizz' : (i % 5 === 0) ? 'Buzz' : String(i);
    out.push(token);
  }
  return out;
}

console.log(fizzBuzz(16).join(', '));

