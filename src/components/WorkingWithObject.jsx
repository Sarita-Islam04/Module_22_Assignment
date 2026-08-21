import { useState } from "react";

const WorkingWithObject = () => {
  const [user, setUser] = useState({
    name: "Sarita",
    age: 25,
  });

  const handleChangeName = () => {
    // Requirements: Use spread operator to update the object
    setUser({
      ...user,
      name: "Sarita Islam",
    });
  };

  const handleReset = () => {
    setUser({
      ...user,
      name: "Sarita",
    });
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="task-badge">Task 5</span>
        <h3>Working with Object</h3>
      </div>
      <div className="card-body text-center">
        <div className="user-details-card">
          <div className="user-info-row">
            <span className="info-label">Name:</span>
            <span className="info-val">{user.name}</span>
          </div>
          <div className="user-info-row">
            <span className="info-label">Age:</span>
            <span className="info-val">{user.age}</span>
          </div>
        </div>
        <div className="btn-group">
          <button className="btn btn-secondary" onClick={handleReset}>
            Reset
          </button>
          <button className="btn btn-primary" onClick={handleChangeName}>
            Change Name
          </button>
        </div>
      </div>
    </div>
  );
};

export default WorkingWithObject;
