// Strategy

interface SortStrategy {
  sort(data: number[]): number[];
}

class AscendingSort implements SortStrategy {
  sort(data: number[]): number[] { return [...data].sort((a, b) => a - b); }
}

class DescendingSort implements SortStrategy {
  sort(data: number[]): number[] { return [...data].sort((a, b) => b - a); }
}

class Sorter {
  constructor(private strategy: SortStrategy) {}
  setStrategy(strategy: SortStrategy) { this.strategy = strategy; }
  run(data: number[]): number[] { return this.strategy.sort(data); }
}

const sorter = new Sorter(new AscendingSort());
console.log(sorter.run([3, 1, 2]));
sorter.setStrategy(new DescendingSort());
console.log(sorter.run([3, 1, 2]));

