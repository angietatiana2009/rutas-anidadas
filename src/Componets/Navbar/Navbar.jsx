import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    
      <nav classname='navbar'>
        <Link to="/">Home</Link>

        <Link to="/products">Products</Link>
        
        <Link to="/contact">Contact</Link>

      </nav>
  );
};

export default Navbar
