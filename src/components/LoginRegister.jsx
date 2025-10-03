// src/components/LoginRegister.jsx
import { useState } from "react";
import { registerUser, loginUser } from "../api";

function LoginRegister({ setAuth }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleAuth = async () => {
    try {
      if (isLogin) {
        const res = await loginUser(username, password);
        localStorage.setItem("token", res.data.access_token);
        setAuth(true);
        alert("Login successful!");
      } else {
        await registerUser(username, password);
        alert("Registration successful! You can now login.");
        setIsLogin(true);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Check console for details.");
    }
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? "Login" : "Register"}</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleAuth}>{isLogin ? "Login" : "Register"}</button>
      <p>
        {isLogin ? "Don't have an account?" : "Already registered?"}{" "}
        <button onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Register" : "Login"}
        </button>
      </p>
    </div>
  );
}

export default LoginRegister;
