import { useState } from "react";

const InputValue = () => {
  const [inputValue, setInputValue] = useState("");
  const [displayedValue, setDisplayedValue] = useState("");

  const handleDisplay = () => {
    setDisplayedValue(inputValue);
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="task-badge">Task 3</span>
        <h3>Input Value</h3>
      </div>
      <div className="card-body">
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Type some text here..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button className="btn btn-primary" onClick={handleDisplay}>
            Display Value
          </button>
        </div>
        <div className="display-output">
          <strong>Displayed Text:</strong>
          <p>{displayedValue || <span className="text-muted">No text submitted yet</span>}</p>
        </div>
      </div>
    </div>
  );
};

export default InputValue;
