import React from 'react';
import picture1 from './images/full-image.png';
import './Stylesheets/Home.css';

const Home = () => {
  const handleQuoteClick = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <main className="hero-section" id="home">
        <h1 className="hero-title">CargoS</h1>
        <p className="subtitle">Your Shipping Partner</p>

        <button className="quote-btn" onClick={handleQuoteClick}>
          GET A QUOTE
        </button>

        <div className="box-container">
          <img src={picture1} alt="Cargo shipping" className="box box1" />
        </div>

        <div className="Notes">
          <div>✔️ Content insurance included.</div>
          <div>✔️ Top-rated international delivery.</div>
          <div>✔️ Free customer support line.</div>
        </div>
      </main>
    </>
  );
};

export default Home;
