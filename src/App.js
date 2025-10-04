import { useState } from 'react';
import './App.css';

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");
  const [result, setResult] = useState("");

  const handleChangeNum1 = (e) => setNum1(e.target.value);
  const handleChangeNum2 = (e) => setNum2(e.target.value);
  const handleChangeNum3 = (e) => setNum3(e.target.value);

  const findGreatest = () => {
    if (num1 === "" || num2 === "" || num3 === "") {
      setResult("Please enter all numbers");
      return;
    }
    const greatest = Math.max(Number(num1), Number(num2), Number(num3));
    setResult("The greatest number is: " + greatest);
  };

  return (
    <div className="container">
      <h1 className="title">💎 Find the Greatest Number 💎</h1>
      <div className="input-row">
        <input
          type="number"
          placeholder="Number 1"
          value={num1}
          onChange={handleChangeNum1}
        />
        <input
          type="number"
          placeholder="Number 2"
          value={num2}
          onChange={handleChangeNum2}
        />
        <input
          type="number"
          placeholder="Number 3"
          value={num3}
          onChange={handleChangeNum3}
        />
      </div>
      <button onClick={findGreatest}>Find Greatest</button>
      {result && <div className="result">{result}</div>}
    </div>
  );
}

export default App;