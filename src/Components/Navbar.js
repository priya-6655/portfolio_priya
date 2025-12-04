// src/components/Navbar.jsx
import React, { useState } from "react";
import "./Styles/Navbar.css";
import { FaEllipsisV } from "react-icons/fa";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    const handleLinkClick = () => {
        setMenuOpen(false)
    }
    return (
        <nav className="navbar">
            <div className="nav-logo">MyPortfolio</div>
            <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
                <FaEllipsisV />
            </div>
            <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
                <li><a href="#hero" onClick={handleLinkClick}>Home</a></li>
                <li><a href="#about" onClick={handleLinkClick}>About</a></li>
                <li><a href="#services" onClick={handleLinkClick}>Services</a></li>
                <li><a href="#skills" onClick={handleLinkClick}>Skills</a></li>
                <li><a href="#resume" onClick={handleLinkClick}>Resume</a></li>
                <li><a href="#portfolio" onClick={handleLinkClick}>Projects</a></li>
                <li><a href="#contact" onClick={handleLinkClick}>Contact</a></li>
            </ul>
        </nav>
    );
}
export default Navbar;
