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
    const response = await axios.post(endpoint,payload);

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
    <div style={{
    width: "320px",
    height:"450px",
    padding: "30px",
    backgroundColor:"#FDFAED",
    borderRadius: "10px",
    boxShadow: "0px 0px 15px rgba(0,0,0,0.4)",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",

    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",

    display: "flex",
    flexDirection: "column",
    gap: "15px",
    boxSizing: "border-box",
    zIndex:-9999
    
     
  }}
>

      <h2>{isLogin ? "Login" : "Register"}</h2>

      <form
      onSubmit={handleSubmit} autoComplete="off">
        <input style={{padding:"10px  ",borderRadius:"5px",margin:"8px 0",border:"none"}}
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
            <input style={{padding:"10px",borderRadius:"5px",margin:"8px 0",border:"none"}}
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
        
        <input style={{padding:"10px",borderRadius:"5px",margin:"8px 0",border:"none"}}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="new-password"
        />{" "}
        <br />
        <button style={{height:"30px",width:"80px",padding:"5px",margin:"20px auto",borderRadius:"5px",border:"none"}} type="submit">{isLogin ? "Login" : "Register"}</button>
      </form>

      <p
        style={{
        marginTop: "15px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "8px"
      }}
>  
  {isLogin ? (
    <>
      <span>Don’t have an account?</span>
      <button
        style={{
          height: "30px",
          width: "80px",
          padding: "5px",
          borderRadius: "5px",
          border: "none",
          cursor: "pointer"
        }}
        onClick={() => setIsLogin(false)}
      >
        Register
      </button>
    </>
  ) : (
    <>
      <span>Already have an account?</span>
      <button
        style={{
          height: "30px",
          width: "80px",
          padding: "5px",
          borderRadius: "5px",
          border: "none",
          cursor:"pointer" 
          
        }}
        onClick={() => setIsLogin(true)}
      >
        Login
      </button>
    </>
  )}
</p>

    </div>
  );
}

export default Auth;
