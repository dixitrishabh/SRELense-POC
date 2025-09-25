import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">SRELense POC</div>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
            Teams Budget
          </NavLink>
        </li>
        <li>
          <NavLink to="/page2" className={({ isActive }) => (isActive ? "active" : "")}>
            MTTR by Duration
          </NavLink>
        </li>
        <li>
          <NavLink to="/page3" className={({ isActive }) => (isActive ? "active" : "")}>
            Availability by Duration
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
