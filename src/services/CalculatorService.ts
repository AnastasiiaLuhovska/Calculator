import {CalculatorService as CalculatorServiceType} from "../types/types";

export default class CalculatorService implements CalculatorServiceType {
  private displayValue: string = "0";
  private firstOperand: number | null = null;
  private waitingForOperand: boolean = false;
  private operator: string | null = null;
  private callback: (value: string) => void;

  constructor(callback: (value: string) => void) {
    this.callback = callback;
  }

  // Handle digit or dot input
  public inputDigit(digit: string): void {
    if (this.waitingForOperand) {
      this.displayValue = digit === "." ? "0." : digit;
      this.waitingForOperand = false;
    } else {
      if (digit === "." && this.displayValue.includes(".")) return;
      this.displayValue =
          this.displayValue === "0" && digit !== "."
              ? digit
              : this.displayValue + digit;
    }
    this.callback(this.displayValue);
  }

  // Handle operator input
  public inputOperator(nextOperator: string): void {
    const inputValue = parseFloat(this.displayValue);
    if (this.firstOperand === null) {
      this.firstOperand = inputValue;
    } else if (this.operator) {
      const result = this.performOperation(this.firstOperand, inputValue, this.operator);
      this.displayValue = String(result);
      this.firstOperand = result;
      this.callback(this.displayValue);
    }
    this.operator = nextOperator;
    this.waitingForOperand = true;
  }

  // Perform calculation
  private performOperation(first: number, second: number, operator: string): number {
    const operations: Record<string, (a: number, b: number) => number> = {
      "+": (a, b) => a + b,
      "-": (a, b) => a - b,
      "*": (a, b) => a * b,
      "/": (a, b) => (b !== 0 ? a / b : NaN),
    };

    if (operations[operator]) {
      return operations[operator](first, second);
    }

    return second;
  }

  // Handle equals
  public inputEquals(): void {
    if (this.operator && this.firstOperand !== null) {
      const inputValue = parseFloat(this.displayValue);
      const result = this.performOperation(this.firstOperand, inputValue, this.operator);
      this.displayValue = String(result);
      this.firstOperand = null;
      this.operator = null;
      this.waitingForOperand = false;
      this.callback(this.displayValue);
    }
  }

  // Clear all state
  public clear(): void {
    this.displayValue = "0";
    this.firstOperand = null;
    this.operator = null;
    this.waitingForOperand = false;
    this.callback(this.displayValue);
  }

  // Get current display value
  public getDisplayValue(): string {
    return this.displayValue;
  }

  // Main handler for key input
  public handleKey = (key: string): void => {
    const actions: Record<string, () => void> = {
      "C": () => this.clear(),
      "=": () => this.inputEquals(),
      "+": () => this.inputOperator("+"),
      "-": () => this.inputOperator("-"),
      "*": () => this.inputOperator("*"),
      "/": () => this.inputOperator("/"),
    };

    if (/^[0-9.]$/.test(key)) {
      this.inputDigit(key);
    } else if (actions[key]) {
      actions[key]();
    }
  }
}


