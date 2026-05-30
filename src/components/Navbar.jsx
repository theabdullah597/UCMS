import React from "react";
import { NavLink } from "react-router-dom";

function NavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `navLink ${isActive ? "navLinkActive" : ""}`}
    >
      {label}
    </NavLink>
  );
}

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbarInner">
        <div className="brand">
          <div className="brandTitle">UCMS</div>
          <div className="brandSubtitle">
            University Course Management System
          </div>
        </div>

        <nav className="navLinks" aria-label="Main navigation">
          <NavItem to="/" label="Home" />
          <NavItem to="/students" label="Students" />
          <NavItem to="/courses" label="Courses" />
          <NavItem to="/enroll" label="Enroll" />
          <NavItem to="/enrollments" label="Enrollments" />
        </nav>
      </div>
    </header>
  );
}
