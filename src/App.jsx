import "./App.css";
import Counter from "./components/Counter";
import ShowHideText from "./components/ShowHideText";
import InputValue from "./components/InputValue";
import UseRefFocus from "./components/UseRefFocus";
import WorkingWithObject from "./components/WorkingWithObject";
import WelcomeEffect from "./components/WelcomeEffect";

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>🚀 React Hook Mastery</h1>
          <p>Module 22 Assignment – Practices on useState, useRef, and useEffect</p>
        </div>
      </header>

      <main className="main-content">
        <div className="tasks-grid">
          <Counter />
          <ShowHideText />
          <InputValue />
          <UseRefFocus />
          <WorkingWithObject />
          <WelcomeEffect />
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with ❤️ for Ostad MERN Stack Development course &copy; 2026</p>
      </footer>
    </div>
  );
}

export default App;
