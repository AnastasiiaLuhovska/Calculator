import React from "react";
import Button from "../Button/Button";
import { useCalculatorContext } from "../../contexts/CalculatorContext";
import styles from "./ButtonPanel.module.css";
import {ButtonPanelProps} from "../../types/types";


const ButtonPanel: React.FC<ButtonPanelProps> = ({ buttons }) => {
  const { service } = useCalculatorContext();

  return (
    <div className={styles.panel}>
      {buttons.map((btn) => (
        <Button key={btn} value={btn} onClick={() => service.handleKey(btn)} />
      ))}
    </div>
  );
};

export default ButtonPanel;