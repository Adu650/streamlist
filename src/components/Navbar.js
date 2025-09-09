import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import InstallPWA from "./InstallPWA";

const Navbar = () => {
  return (
    <header className="nav">
      <div className="brand">StreamList</div>
      <nav className="links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/events">Events</NavLink>
        <NavLink to="/completed">Completed</NavLink>
        <NavLink to="/search">Search</NavLink>
        <NavLink to="/about">About</NavLink>
         <InstallPWA />
      </nav>
      
    </header>
    
  );
};


export default Navbar;
