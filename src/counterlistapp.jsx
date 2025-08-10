import React, { useState, useEffect } from "react";
import "./style.css"; // You can keep your CSS file as-is

export default function CounterListApp() {
  const [count, setCount] = useState(0);
  const [numbers, setNumbers] = useState([]);
  const [sortOrder, setSortOrder] = useState("desc");

  // Load from localStorage on mount
  useEffect(() => {
    const savedNumbers = JSON.parse(localStorage.getItem("numbersList")) || [];
    setNumbers(savedNumbers);
  }, []);

  // Save to localStorage whenever numbers change
  useEffect(() => {
    localStorage.setItem("numbersList", JSON.stringify(numbers));
  }, [numbers]);

  const increment = () => setCount(count + 1);

  const decrement = () => {
    if (count > 0) setCount(count - 1);
  };

  const addToList = () => {
    if (count > 0 && !numbers.includes(count)) {
      setNumbers([...numbers, count]);
    }
    setCount(0);
  };

  const removeNumber = (num) => {
    setNumbers(numbers.filter((n) => n !== num));
  };

  const resetList = () => setNumbers([]);

  const sortList = () => {
    const newOrder = sortOrder === "asc" ? "desc" : "asc";
    const sorted = [...numbers].sort((a, b) =>
      newOrder === "asc" ? a - b : b - a
    );
    setNumbers(sorted);
    setSortOrder(newOrder);
  };

  const maxNum = numbers.length > 0 ? Math.max(...numbers) : null;
  const minNum = numbers.length > 0 ? Math.min(...numbers) : null;

  return (
    <div>
      <div>
        <h1 className="title">Counter & List App</h1>
        {/* Counter Card */}
        <div className="card">
          <h2>Counter</h2>
          <div className="counter-controls">
            <button onClick={decrement}>-</button>
            <span style={{ fontSize: "20px", fontWeight: "bold", color: "#000" }}>
              {count}
            </span>
            <button onClick={increment}>+</button>
          </div>
          <button onClick={addToList} className="add-btn">
            Add to List
          </button>
        </div>

        {/* List Card */}
        <div className="card">
          <div className="list-header">
            <h2>Numbers List</h2>
            <div className="list-buttons">
              <button onClick={resetList} className="reset-btn">
                Reset
              </button>
              <button onClick={sortList} className="sort-btn">
                Sort {sortOrder === "asc" ? "↑" : "↓"}
              </button>
            </div>
          </div>
          <ul>
            {numbers.map((num, index) => (
              <li
                key={index}
                className={
                  num === maxNum ? "highest" : num === minNum ? "lowest" : ""
                }
              >
                {num}{" "}
                <span style={{ color: "gray", fontSize: "12px" }}>
                  #{index + 1}
                </span>
                <button onClick={() => removeNumber(num)}>✕</button>
              </li>
            ))}
          </ul>
          <p className="total">Total numbers: {numbers.length}</p>
        </div>
      </div>
    </div>
  );
}
