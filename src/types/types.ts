export interface CalculatorService {
  handleKey: (key: string) => void;
  getDisplayValue: () => string;
  clear: () => void;
  inputDigit: (digit: string) => void;
  inputOperator: (operator: string) => void;
  inputEquals: () => void;
}
export type displayValue = string & { __brand: "displayValue" };


export interface CalculatorContextProps {
  service: CalculatorService;
  displayValue: string;
  setDisplayValue: (value: string) => void;
}

export interface ButtonPanelProps {
  buttons: string[];

}