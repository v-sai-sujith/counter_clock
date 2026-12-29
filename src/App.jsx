import { useState } from 'react';
import './App.css';

function App() {
  const [counter, setCounter] = useState({
    count: 0,
    history: [0],
  });
  const [amount, setAmount] = useState('');

  const { count, history } = counter;

  function updateCount(change) {
    setCounter((prev) => {
      const nextCount = Math.max(0, prev.count + change);
      if (nextCount === prev.count) {
        return prev;
      }

      return {
        count: nextCount,
        history: [...prev.history, nextCount].slice(-5),
      };
    });
  }

  function handleAddAmount(e) {
    e.preventDefault();
    if (amount.trim() === '') {
      return;
    }

    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount)) {
      return;
    }

    updateCount(parsedAmount);
  }

  function handleReset() {
    setCounter({
      count: 0,
      history: [0],
    });
    setAmount('');
  }

  return (
    <div className="container">
      <div className="box">
        <h1 className="count-box">{count}</h1>

        <div className="buttons">
          <button onClick={() => updateCount(-10)} disabled={count === 0}>
            -10
          </button>
          <button onClick={() => updateCount(-1)} disabled={count === 0}>
            -1
          </button>
          <button onClick={() => updateCount(1)}>+1</button>
          <button onClick={() => updateCount(5)}>+5</button>
          <button onClick={() => updateCount(10)}>+10</button>
          <button onClick={handleReset}>Reset</button>
        </div>

        <form className="amount-form" onSubmit={handleAddAmount}>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Add this amount"
            aria-label="Add this amount"
          />
          <button type="submit" disabled={amount.trim() === ''}>
            Add amount
          </button>
        </form>

        <div className="history">
          <p className="history-title">History</p>
          <ul className="history-list">
            {history.map((value, index) => (
              <li key={index}>{value}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
