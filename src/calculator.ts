import fs = require('node:fs/promises');

/**
 * Record of a single calculation
 */
declare namespace Calculator {
  interface CalculationRecord {
    timestamp: Date;
    operation: string;
    operands: number[];
    result: number;
  }
}

// Internal alias for cleaner code within the module
type CalculationRecord = Calculator.CalculationRecord;

/**
 * Serialized record for JSON persistence (timestamp as ISO string)
 */
interface SerializedCalculationRecord {
  timestamp: string;
  operation: string;
  operands: number[];
  result: number;
}

/**
 * Calculator class with basic math operations and history tracking
 */
class Calculator {
  private history: CalculationRecord[] = [];
  private historyFilePath: string;

  constructor(historyFilePath: string = 'calculator-history.json') {
    this.historyFilePath = historyFilePath;
  }

  /**
   * Load history from file. Call this after construction to restore persisted history.
   */
  async loadHistory(): Promise<void> {
    try {
      const data = await fs.readFile(this.historyFilePath, 'utf-8');
      const parsed = JSON.parse(data) as SerializedCalculationRecord[];
      this.history = parsed.map((record) => ({
        ...record,
        timestamp: new Date(record.timestamp),
      }));
    } catch (error) {
      // File doesn't exist or is invalid - start with empty history
      this.history = [];
    }
  }

  private async saveHistory(): Promise<void> {
    const serialized: SerializedCalculationRecord[] = this.history.map((record) => ({
      ...record,
      timestamp: record.timestamp.toISOString(),
    }));
    await fs.writeFile(this.historyFilePath, JSON.stringify(serialized, null, 2), 'utf-8');
  }

  private async recordOperation(operation: string, operands: number[], result: number): Promise<void> {
    this.history.push({
      timestamp: new Date(),
      operation,
      operands,
      result,
    });
    await this.saveHistory();
  }

  async add(a: number, b: number): Promise<number> {
    const result = a + b;
    await this.recordOperation('add', [a, b], result);
    return result;
  }

  async subtract(a: number, b: number): Promise<number> {
    const result = a - b;
    await this.recordOperation('subtract', [a, b], result);
    return result;
  }

  async multiply(a: number, b: number): Promise<number> {
    const result = a * b;
    await this.recordOperation('multiply', [a, b], result);
    return result;
  }

  async divide(a: number, b: number): Promise<number> {
    if (b === 0) {
      throw new Error('Division by zero');
    }
    const result = a / b;
    await this.recordOperation('divide', [a, b], result);
    return result;
  }

  getHistory(): CalculationRecord[] {
    return [...this.history];
  }

  async clearHistory(): Promise<void> {
    this.history = [];
    await this.saveHistory();
  }
}

export = Calculator;
