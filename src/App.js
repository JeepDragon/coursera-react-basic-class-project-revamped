import {
  useState,
  useRef
} from "react"; 
import "./App.css";

function App() { 
  const calculationRef = useRef("");
  const [calculation, setCalculation] = useState("");
  const resultRef = useRef("");
  const [result, setResult] = useState(0);

  function clearCalculation() {
    setCalculation("");
  };

  function clearResult() {
    setResult(0);
  };

  function clear(e) {
    e.preventDefault();
    clearResult();
    clearCalculation();
  };

  const addToCalculation = (e, character) => {
    e.preventDefault();
    const charValue = (character ? character : e.target.textContent);
    let calculationString = (calculation === "" ? "" : calculation);
    switch (charValue) {
      case ".":
        if (!calculationString.endsWith(".")) {
          calculationString += charValue;
        }
        break;
      case "/":
      case "**":
      case "*":
      case "-":
      case "+":
        if (!calculationString.endsWith("/")
          && !calculationString.endsWith("*")
          && !calculationString.endsWith("-")
          && !calculationString.endsWith("+")
        ) {
          calculationString += charValue;
        }
        break;
      case "DEL":
        if (calculationString.length > 0) {
          calculationString = calculationString.slice(0, -1);
        }
        break;
      default:
        calculationString += charValue;
        break;
    }
    setCalculation(calculationString);
  }

  function equals(e) {
    e.preventDefault();
    let answer;
    try {
      if (calculation.length > 0) {
        answer = eval(calculation);
        setResult(answer);
        setCalculation("");
      }
    } catch (ex) {
      alert(`"${calculation}" is an invalid calculation!`);
    }
  };

  return (
    <div className="container">
      <h1>Simple Calculator</h1>
      <form className="calculator">

        <label for="resultBox">Result</label>
        <input className="value" id="resultBox" ref={resultRef} type="text" readOnly value={result} />
        <label for="calculationBox">Calculation</label>
        <input className="value" id="calculationBox" ref={calculationRef} type="text" readOnly value={calculation} />

        <button className="clear" onClick={clear}>CE</button>
        <button onClick={addToCalculation}>(</button>
        <button onClick={addToCalculation}>)</button>
        <button onClick={addToCalculation}>DEL</button>

        <button onClick={(e) => addToCalculation(e, "%")}>mod</button>
        <button onClick={(e) => addToCalculation(e, "**")}><i>x<sup>y</sup></i></button>
        <button onClick={(e) => addToCalculation(e, "/")}>&divide;</button>
        <button onClick={(e) => addToCalculation(e, "*")}>&times;</button>

        <button onClick={addToCalculation}>7</button>
        <button onClick={addToCalculation}>8</button>
        <button onClick={addToCalculation}>9</button>
        <button onClick={addToCalculation}>-</button>

        <button onClick={addToCalculation}>4</button>
        <button onClick={addToCalculation}>5</button>
        <button onClick={addToCalculation}>6</button>
        <button className="num plus" onClick={addToCalculation}>+</button>

        <button onClick={addToCalculation}>1</button>
        <button onClick={addToCalculation}>2</button>
        <button onClick={addToCalculation}>3</button>

        <button onClick={addToCalculation}>0</button>
        <button onClick={addToCalculation}>00</button>
        <button onClick={addToCalculation}>.</button>
        <button className="equal" onClick={equals}>=</button>

      </form>
    </div>
  );
}

export default App;
