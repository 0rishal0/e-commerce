import React, { useState,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Menu() {

  const [data, setData] = useState(null);      
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);  
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();


  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/");
        console.log("API response:", response.data);
        setData(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching API:", err);
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    alert("Logged out successfully!");
    navigate("/login");
    setIsOpen(false); // close menu
  };

  return (
    <>

        <div
          onClick={() => setIsOpen(true)}
          style={{
            fontSize: "28px",
            cursor: "pointer",
            userSelect: "none",
            
          }}
        >
          ☰
        </div>

      {/* ✅ Slide-in menu */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: isOpen ? 0 : "-100%",
          width: "100%",
          height: "100vh",
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          color: "white",
          transition: "right 0.4s ease",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 2000,
        }}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          style={{
            position: "absolute",
            top: "20px",
            right: "30px",
            background: "none",
            border: "none",
            fontSize: "28px",
            color: "white",
            cursor: "pointer",
            
          }}
        >
          ✖
        </button>

        {loading && (
        <p style={{ position: "fixed", bottom: 10, left: 10, color: "gray" }}>
          Loading...
        </p>
      )}
      {error && (
        <p style={{ position: "fixed", bottom: 10, left: 10, color: "red" }}>
          {error}
        </p>
      )}

        {/* Menu Options */}
        <ul style={{ listStyle: "none", textAlign: "center", padding: 0 }}>
          <li
            style={{
              margin: "20px 0",
              fontSize: "24px",
              cursor: "pointer",
            }}
            onClick={() => {
              navigate("/");
              setIsOpen(false);
            }}
          >
            Home
          </li>

          <li
            style={{
              margin: "20px 0",
              fontSize: "24px",
              cursor: "pointer",
              color: "red",
            }}
            onClick={handleLogout}
          >
            Logout
          </li>
                  <li
            style={{
              margin: "20px 0",
              fontSize: "24px",
              cursor: "pointer",
            }}
            onClick={() => {
              navigate("/contact");
              setIsOpen(false);
            }}
          >
            Contact Us
          </li>
        </ul>
      </div>
    </>
  );
}

export default Menu;

