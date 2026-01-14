/**
 * Record of a single calculation
 */
interface CalculationRecord {
  timestamp: Date;
  operation: string;
  operands: number[];
  result: number;
}

/**
 * Calculator class with basic math operations and history tracking
 */
class Calculator {
  private history: CalculationRecord[] = [];

  private recordOperation(operation: string, operands: number[], result: number): void {
    this.history.push({
      timestamp: new Date(),
      operation,
      operands,
      result,
    });
  }

  add(a: number, b: number): number {
    const result = a + b;
    this.recordOperation('add', [a, b], result);
    return result;
  }

  subtract(a: number, b: number): number {
    const result = a - b;
    this.recordOperation('subtract', [a, b], result);
    return result;
  }

  multiply(a: number, b: number): number {
    const result = a * b;
    this.recordOperation('multiply', [a, b], result);
    return result;
  }

  divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error('Division by zero');
    }
    const result = a / b;
    this.recordOperation('divide', [a, b], result);
    return result;
  }

  getHistory(): CalculationRecord[] {
    return [...this.history];
  }

  clearHistory(): void {
    this.history = [];
  }
}

export = Calculator;
