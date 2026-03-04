import './App.css';
import { useState } from "react";

function App() {
  const [randomNumber, setRandomNumber] = useState(
    Math.floor(Math.random() * 100) + 1
  );
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState("");
  const [count, setCount] = useState(0);

  const handleClick = () => {
    const guess = parseInt(inputValue);

    if (!inputValue) {
      setResult("Nhập số từ 1-100");
      return;
    }

    if (guess < 1 || guess > 100) {
      setResult("Số phải từ 1 đến 100!");
      return;
    }

    if (count >= 10) {
      setResult("Hết lượt rồi! Số đúng là " + randomNumber);
      return;
    }

    setCount(count + 1);

    if (guess < randomNumber) {
      setResult("Thấp quá!");
    } else if (guess > randomNumber) {
      setResult("Cao quá!");
    } else {
      setResult("Chính xác!");
    }

    if (count + 1 === 10 && guess !== randomNumber) {
      setResult("Hết 10 lượt! Số đúng là " + randomNumber);
    }

    setInputValue("");
  };

  const resetGame = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setCount(0);
    setResult("");
    setInputValue("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h2>Game đoán số</h2>
      <p>Đoán số từ 1 đến 100</p>

      <input
        type="number"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <button onClick={handleClick}>Đoán</button>
      <button onClick={resetGame} style={{ marginLeft: 10 }}>
        Chơi lại
      </button>

      <p>Lượt: {count}/10</p>
      <p>{result}</p>
    </div>
  );
}
export default App;
