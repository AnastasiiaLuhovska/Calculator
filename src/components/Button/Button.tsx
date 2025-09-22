
import React, { MouseEventHandler } from "react";
import styles from "./Button.module.css";

interface ButtonProps {
  value: string;
  onClick: MouseEventHandler<HTMLButtonElement>
}

const Button: React.FC<ButtonProps> = ({ value, onClick }) => {
  const getButtonClass = (value: string) => {
    if (value === "C") return `${styles.button} ${styles.clear}`;
    if (["+", "-", "*", "/", "="].includes(value)) return `${styles.button} ${styles.operator}`;
    return styles.button;
  };

  return (
    <button
      className={getButtonClass(value)}
      onClick={onClick}
    >
      {value}
    </button>
  );
};

export default Button;