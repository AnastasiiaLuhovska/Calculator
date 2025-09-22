import React from "react";
import ButtonPanel from "./components/ButtonPanel/ButtonPanel";
import Display from "./components/Display/Display";
import { useCalculatorContext } from "./contexts/CalculatorContext";
import { displayValue } from "./types/types";
import styles from "./App.module.css";
import {buttons} from "./constants/constants";

const Calculator: React.FC = () => {
  const { displayValue } = useCalculatorContext();

  return (
    <div className={styles.calculator}>
      <Display value={displayValue as displayValue} />
      <ButtonPanel buttons={buttons}  />
    </div>
  );
};

export default Calculator;