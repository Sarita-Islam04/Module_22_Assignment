# Module 22 Assignment – React Hooks Mastery (Sarita Islam)

This project is a React.js application created using **Vite**, demonstrating the implementation of fundamental React hooks: `useState`, `useRef`, and `useEffect`.

---

## 📁 Project Structure

```
module22_assignment_sarita/
├── src/
│   ├── App.jsx                 # Dashboard Layout wrapping all tasks
│   ├── App.css                 # Custom Styling (fully responsive & premium design)
│   ├── main.jsx                # Application Entry Point
│   └── components/
│       ├── Counter.jsx         # Task 1: useState Counter (Increase/Decrease)
│       ├── ShowHideText.jsx    # Task 2: Show/Hide Text ("Hello React")
│       ├── InputValue.jsx      # Task 3: Display Input Value on Button Click
│       ├── UseRefFocus.jsx     # Task 4: useRef Input Focus
│       ├── WorkingWithObject.jsx# Task 5: Object State Update with Spread Operator
│       └── WelcomeEffect.jsx   # Task 6: useEffect logging "Component Loaded"
```

---

## 🚀 Tasks Covered

### 1. useState Counter (`Counter.jsx`)
- Implements a counter with two buttons: **Increase** and **Decrease**.
- Manages state updates using `useState`.

### 2. Show/Hide Text (`ShowHideText.jsx`)
- Toggles the visibility of the text **"Hello React"** using a conditional rendering check and `useState`.

### 3. Input Value (`InputValue.jsx`)
- Captures typing value using a controlled input.
- Displays the value on the screen only when the **"Display Value"** button is clicked.

### 4. useRef Focus (`UseRefFocus.jsx`)
- References an input DOM node directly using `useRef`.
- Focuses the input element programmatically when the button is clicked.

### 5. Working with Object (`WorkingWithObject.jsx`)
- Defines an initial user state object: `{ name: "Sarita", age: 25 }`.
- Updates the name to "Sarita Islam" using the **spread operator** (`...user`) to ensure immutable state updates.

### 6. useEffect Hook (`WelcomeEffect.jsx`)
- Displays the text **"Welcome to React"**.
- Prints **"Component Loaded"** in the browser console when the component first mounts.

---

## 🛠️ Installation & Setup

### 1. Clone/Download the project folder
```bash
cd module22_assignment_sarita
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```

The application will run locally at `http://localhost:5173`.
