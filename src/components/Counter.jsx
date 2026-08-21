import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <div className="card-header">
        <span className="task-badge">Task 1</span>
        <h3>useState Counter</h3>
      </div>
      <div className="card-body text-center">
        <div className="display-value">{count}</div>
        <div className="btn-group">
          <button className="btn btn-danger" onClick={() => setCount(count - 1)}>
            Decrease
          </button>
          <button className="btn btn-primary" onClick={() => setCount(count + 1)}>
            Increase
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
