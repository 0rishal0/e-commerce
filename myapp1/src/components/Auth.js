import React, { useState } from "react";
import axios from "axios";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setemail] =useState("")

const handleSubmit = async (e) => {
  e.preventDefault();

  const endpoint = isLogin
    ? "http://127.0.0.1:8000/login/"
    : "http://127.0.0.1:8000/register/";

  const payload = isLogin
      ? { username, password }
      : { username, email, password }; // include email for register

  try {
    const response = await axios.post(endpoint, { payload });

    if (isLogin) {
      alert("Login successful!");

      // store both tokens
      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);

      // redirect or reload after login
      window.location.href = "/cart"; // optional
    } else {
      alert("Registration successful! Please log in now.");
      setIsLogin(true);
    }
  } catch (error) {
    console.error(error);
    alert("Error: " + (error.response?.data?.detail || "Something went wrong"));
  }
};


  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>{isLogin ? "Login" : "Register"}</h2>

      <form onSubmit={handleSubmit} autoComplete="off">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          autoComplete="new-username"
        />{" "}
        <br />
        
        {!isLogin && (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setemail(e.target.value)}
              required
              autoComplete="new-email"
            />{" "}
            <br />
          </>
        )}
        
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="new-password"
        />{" "}
        <br />
        <button type="submit">{isLogin ? "Login" : "Register"}</button>
      </form>

      <p style={{ marginTop: "15px" }}>
        {isLogin ? (
          <>
            Don’t have an account?{" "}
            <button onClick={() => setIsLogin(false)}>Register</button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button onClick={() => setIsLogin(true)}>Login</button>
          </>
        )}
      </p>
    </div>
  );
}

export default Auth;
