// src/App.jsx
import { useState } from "react";
import LoginRegister from "./components/LoginRegister";
import NotesDashboard from "./components/NotesDashboard";
import "./index.css";

function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("token"));

  return (
    <div className="app-container">
      <h1>Smart Notes App</h1>
      {auth ? (
        <NotesDashboard setAuth={setAuth} />
      ) : (
        <LoginRegister setAuth={setAuth} />
      )}
    </div>
  );
}

export default App;
