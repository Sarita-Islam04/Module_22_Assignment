import { useEffect } from "react";

const WelcomeEffect = () => {
  useEffect(() => {
    // Requirements: Print "Component Loaded" in the browser console when the component loads
    console.log("Component Loaded");
  }, []); // Empty dependency array ensures it only runs once when the component mounts

  return (
    <div className="card full-width-card">
      <div className="card-header">
        <span className="task-badge">Task 6</span>
        <h3>useEffect Hook</h3>
      </div>
      <div className="card-body text-center welcome-body">
        <h2 className="welcome-heading">Welcome to React</h2>
        <p className="welcome-desc">
          Check your browser developer console (<code>F12</code> or Right-click &rarr; Inspect &rarr; Console)
          to see the <strong>"Component Loaded"</strong> message printed by the <code>useEffect</code> hook.
        </p>
      </div>
    </div>
  );
};

export default WelcomeEffect;
