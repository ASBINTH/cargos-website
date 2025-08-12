import React, { useState } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import './Stylesheets/Footer.css';

const Footer = () => {
  const [activePolicy, setActivePolicy] = useState(null);

  const policyContent = {
     terms: `By accessing or using CargoS services, you agree to comply with our shipping policies and terms. CargoS reserves the right to update these terms at any time without prior notice. All goods must comply with our shipping regulations, and customers are responsible for accurate documentation and legal compliance.`,

    privacy: `CargoS is committed to protecting your privacy. We collect only necessary information such as your name, contact details, and shipping addresses to fulfill your orders. We do not sell, rent, or share your personal data with third parties except where required for delivery or by law.`,

    refund: `Refunds for shipping services may be issued under limited circumstances, such as shipment cancellation prior to dispatch, damage caused by CargoS negligence, or service failure. Claims must be filed within 7 days of delivery. Refund eligibility is reviewed case-by-case.`,

    accessibility: `CargoS is dedicated to ensuring our website and services are accessible to all users, including those with disabilities. We follow Web Content Accessibility Guidelines (WCAG) 2.1 standards and continuously work to improve usability. If you face accessibility issues, please contact our support team.`
  };

  const closeModal = () => {
    setActivePolicy(null);
  };

  return (
    <>
      <footer className="footer-section">

        <div className="arrow-strip">
          <div className="arrow-track">
            <div className="arrow-sequence">
              {Array(20).fill(null).map((_, index) => (
                <span key={index} className="arrow">➜</span>
              ))}
            </div>
            <div className="arrow-sequence">
              {Array(20).fill(null).map((_, index) => (
                <span key={index + 100} className="arrow">➜</span>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-content">
          <div className="footer-column contact-info">
            <h2 className="footer-logo">Cargo<span className="bold">S</span></h2>
            <p>123-456-7890</p>
            <p>info@mysite.com</p>
            <p>500 Terry Francine street,<br />San Francisco, CA 94158</p>
          </div>

          <div className="footer-column">
            <nav className="footer-nav">
              <div className="footer-navlink"><Link smooth to="#services">Services</Link></div>
              <div className="footer-navlink"><Link smooth to="#prizing">Pricing</Link></div>
              <div className="footer-navlink"><Link smooth to="#contact">Contact</Link></div>
            </nav>
          </div>

          <div className="footer-column">
            <p onClick={() => setActivePolicy('terms')}>TERMS & CONDITIONS</p>
            <p onClick={() => setActivePolicy('privacy')}>PRIVACY POLICY</p>
            <p onClick={() => setActivePolicy('refund')}>REFUND POLICY</p>
            <p onClick={() => setActivePolicy('accessibility')}>ACCESSIBILITY STATEMENT</p>
          </div>

          <div className="footer-column">
            <p>FACEBOOK</p>
            <p>INSTAGRAM</p>
            <p>TIKTOK</p>
            <p>YOUTUBE</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 on CargoS. Built by <a href="https://www.asbinth.com" target="_blank" rel="noreferrer"> ASBINTH</a></p>
        </div>
      </footer>

      
      {activePolicy && (
        <div className="modal-overlay3" onClick={closeModal}>
          <div className="modal-content3" onClick={e => e.stopPropagation()}>
            <h2>{activePolicy.replace(/^\w/, c => c.toUpperCase())}</h2>
            <p>{policyContent[activePolicy]}</p>
            <button className="close-button3" onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
