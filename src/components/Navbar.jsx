import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <nav className="navbar">
            <div className="nav-left">
                <img src="/logo.svg" alt="EazyMoney Logo" className="logo-img" />
                <span className="brand-name">EazyMoney</span>
            </div>

            <div className="nav-center">
                <a href="#home">Home</a>
                <a href="#features">Features</a>
                <a href="#dashboard">Dashboard</a>
                <a href="#pricing">Pricing</a>
            </div>

            <div className="nav-right">
                <span className="lang-selector">Eng</span>
                <button className="start-btn">Start Now</button>

                <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
                <a href="#home" onClick={closeMenu}>Home</a>
                <a href="#features" onClick={closeMenu}>Features</a>
                <a href="#dashboard" onClick={closeMenu}>Dashboard</a>
                <a href="#pricing" onClick={closeMenu}>Pricing</a>
                <button className="start-btn" style={{ display: 'block', marginTop: '20px' }}>Start Now</button>
            </div>
        </nav>
    );
};

export default Navbar;
