import React from "react";
import { displayValue } from "../../types/types";
import styles from "./Display.module.css";

const Display: React.FC<{ value: displayValue | undefined }> = ({ value }) => (
  <div className={styles.display}>
    <div className={styles.input}>{value || "0"}</div>
  </div>
);

export default Display;