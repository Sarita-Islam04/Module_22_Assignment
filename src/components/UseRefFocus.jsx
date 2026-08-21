import { useRef } from "react";

const UseRefFocus = () => {
  const inputRef = useRef(null);

  const handleFocus = () => {
    // Focus the input field using useRef reference
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="task-badge">Task 4</span>
        <h3>useRef Focus Input</h3>
      </div>
      <div className="card-body">
        <div className="input-group">
          <input
            ref={inputRef}
            type="text"
            className="form-control"
            placeholder="Click the button to focus me..."
          />
          <button className="btn btn-warning text-dark" onClick={handleFocus}>
            Focus Input
          </button>
        </div>
        <div className="info-helper-text">
          Uses <code>useRef()</code> to access the direct DOM node of the input and trigger <code>.focus()</code> without causing re-renders.
        </div>
      </div>
    </div>
  );
};

export default UseRefFocus;
