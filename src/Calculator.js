import React, { useState } from "react";
import { evaluate, sin, cos, tan } from "mathjs";
import "./Calculator.css";

function Calculator() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);

  const scientificButtons = ["sin", "cos", "tan", "log", "sqrt", "^"];
  const basicButtons = [
    "CE", "⌫", "%", "/", 
    "(", ")", 
    "7", "8", "9", "-", 
    "4", "5", "6", "+", 
    "1", "2", "3", "=", 
    "0", ".",
  ];

  const handleClick = (value) => {
    if (value === "CE") {
      setInput("");
    } else if (value === "⌫") {
      setInput(input.slice(0, -1));
    } else if (value === "=") {
      try {
        let expr = input;

        // Convert degrees to radians for sin, cos, tan
        expr = expr.replace(/sin\(([^)]+)\)/g, (_, val) => {
          return sin((parseFloat(val) * Math.PI) / 180);
        });
        expr = expr.replace(/cos\(([^)]+)\)/g, (_, val) => {
          return cos((parseFloat(val) * Math.PI) / 180);
        });
        expr = expr.replace(/tan\(([^)]+)\)/g, (_, val) => {
          return tan((parseFloat(val) * Math.PI) / 180);
        });

        // log base 10
        expr = expr.replace(/log\(([^)]+)\)/g, (_, val) => {
          return Math.log10(parseFloat(val));
        });

        // sqrt
        expr = expr.replace(/sqrt\(([^)]+)\)/g, (_, val) => {
          return Math.sqrt(parseFloat(val));
        });

        const result = evaluate(expr);
        setHistory([{ expression: input, result }, ...history]);
        setInput(result.toString());
      } catch {
        setInput("Error");
      }
    } else {
      const lastChar = input.slice(-1);
      const operators = ["+", "-", "*", "/", "%", "^"];

      if (operators.includes(value) && operators.includes(lastChar)) return;

      if (scientificButtons.includes(value)) {
        setInput(input + value + "(");
      } else {
        setInput(input + value);
      }
    }
  };

  const handleHistoryClick = (item) => {
    setInput(item.result.toString());
  };

  return (
    <div className="calculator">
      <div className="display">{input || "0"}</div>

      <div className="buttons">
        {scientificButtons.map((btn) => (
          <button key={btn} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
        {basicButtons.map((btn) => (
          <button
            key={btn}
            className={btn === "=" ? "equals" : ""}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>

      <div className="history">
        <h3>History</h3>
        <ul>
          {history.map((item, index) => (
            <li key={index} onClick={() => handleHistoryClick(item)}>
              {item.expression} = {item.result}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Calculator;
