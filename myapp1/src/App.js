import React from "react";
import Home from "./components/Home";
import Cart from "./components/Cart";
import Products from "./components/Products";
import Register from "./components/Register";
import Login from "./components/Login";
import {Routes,Route,Link} from "react-router-dom";
import './App.css'

function App() {

    return (
    <div>
      <h1>m0r0u0</h1>
      <nav> {/* Add a navigation bar */}
        <Link to="/">Home</Link> |{""}
        <Link to="products/">Products</Link>|{""}
        <Link to="cart/">Cart</Link>|{""}
        <Link to="login/">Login</Link>|{""}
        <Link to="register/">Register</Link>
        
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="products/" element={<Products />} />
        <Route path="cart/" element={<Cart />} />
        <Route path="login/" element={<Login />} />
        <Route path="register/" element={<Register />} />
      </Routes>
    </div>
  );

}

export default App;
