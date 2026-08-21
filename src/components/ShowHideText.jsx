import { useState } from "react";

const ShowHideText = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="card">
      <div className="card-header">
        <span className="task-badge">Task 2</span>
        <h3>Show/Hide Text</h3>
      </div>
      <div className="card-body text-center">
        <div className="display-box">
          {isVisible ? <h2 className="visible-text">Hello React</h2> : <div className="placeholder-box">Text Hidden</div>}
        </div>
        <button className="btn btn-secondary" onClick={() => setIsVisible(!isVisible)}>
          Show/Hide
        </button>
      </div>
    </div>
  );
};

export default ShowHideText;
