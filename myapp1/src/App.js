import React from "react";
import Cart from "./components/Cart";
import Products from "./components/Products";
import Auth from "./components/Auth";
import Menu from "./components/Menu";
import Home from "./components/Home";


import {Routes,Route,Link} from "react-router-dom";
import './App.css'


function App() {

   

    return (
    <div>
      <header className="navbar">
      <h1 className="logo">m0r0u0</h1>
  
      <nav className="nav-links"> {/* Add a navigation bar */}
        <Link to="products/">Products</Link>
        <Link to="cart/">Cart</Link>
        <Link to="login/">Sign up</Link>
         <Menu/>
      </nav>
      </header>
      <div className="main-content">
    
      <Routes>
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/" element={<Home/>}/>
      </Routes>
    </div>
    </div>
  );

}

export default App;
