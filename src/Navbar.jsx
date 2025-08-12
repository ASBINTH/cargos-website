import React, { useState } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import { GiHamburgerMenu } from 'react-icons/gi';
import { BiLogInCircle } from 'react-icons/bi';
import './Stylesheets/Navbar.css'; 

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const toggleNavbar = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-left">
          <h1 className="logo">
            Cargo<span className="bold">S</span>
          </h1>
        </div>

        <div className="hamburger" onClick={toggleNavbar}>
          <GiHamburgerMenu size={24} />
        </div>

        <nav className={`navbar-center ${isMenuOpen ? 'open' : ''}`}>
          <Link smooth to="#home" className="nav-link" onClick={() => setIsMenuOpen(false)}>HOME</Link>
          <Link smooth to="#whyus" className="nav-link" onClick={() => setIsMenuOpen(false)}>WHY US</Link>
          <Link smooth to="#services1" className="nav-link" onClick={() => setIsMenuOpen(false)}>SERVICES</Link>
          <Link smooth to="#prizing" className="nav-link" onClick={() => setIsMenuOpen(false)}>PRICING</Link>
          <Link smooth to="#faq" className="nav-link" onClick={() => setIsMenuOpen(false)}>FAQ</Link>
          <Link smooth to="#contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>GET A QUOTE</Link>
        </nav>

        <div className="navbar-right">
          <button className="login-button" onClick={() => setIsLoginOpen(true)}>
            <BiLogInCircle className="login-icon" /> Log In
          </button>
        </div>
      </header>

      {isLoginOpen && (
        <div className="modal-overlay1" onClick={() => setIsLoginOpen(false)}>
          <div className="modal-content1" onClick={(e) => e.stopPropagation()}>
            <h2>Login</h2>
            <form className="login-form">
              <input type="text" placeholder="Username" />
              <input type="password" placeholder="Password" />
              <button type="submit">Login</button>
              <button type="button" className="close-btn1" onClick={() => setIsLoginOpen(false)}>Close</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
