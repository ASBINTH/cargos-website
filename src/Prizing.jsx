import React, { useState } from 'react';
import './Stylesheets/Prizing.css';

const Prizing = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const openModal = (plan) => {
    setSelectedPlan(plan);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedPlan(null);
  };

  const plans = [
    { name: 'Economy Package', price: 30 },
    { name: 'Priority Package', price: 50, best: true },
    { name: 'Deluxe Package', price: 80 }
  ];

  return (
    <section id="prizing">
      <div className="pricing-section">
        <h2 className="pricing-heading">COMPREHENSIVE SOLUTIONS</h2>
        <div className="pricing-cards">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.best ? 'highlight' : ''}`}>
              {plan.best && <div className="best-value">Best Value</div>}
              <h3>{plan.name}</h3>
              <p className="price">$<span>{plan.price}</span></p>
              <p className="description">
                Briefly describe the types of services offered and highlight any special benefits or features.
              </p>
              <p className="validity">Valid for 12 months</p>
              <button className="select-btn" onClick={() => openModal(plan)}>SELECT</button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedPlan && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Checkout</h2>
            <hr />
            <div className="modal-body">
              <div className="modal-left">
                <h3>1 Sign Up</h3>
                <p>
                  To purchase this plan and use its benefits in the future, log in to your account or sign up.
                </p>
                <div className="auth-buttons">
                  <button className="black-btn">Sign Up</button>
                  <button className="white-btn">Log In</button>
                </div>
              </div>
              <div className="modal-right">
                <h3>Order summary</h3>
                <div className="summary-box">
                  <div className="summary-row">
                    <span>{selectedPlan.name}</span>
                    <span>${selectedPlan.price.toFixed(2)}</span>
                  </div>
                  <p className="duration">Duration: 12 months</p>
                  <hr />
                  <div className="summary-row total">
                    <strong>Total</strong>
                    <strong>${selectedPlan.price.toFixed(2)}</strong>
                  </div>
                </div>
                <p className="secure"><span role="img" aria-label="lock">🔒</span> Secure Checkout</p>
              </div>
            </div>
            <button className="close-btn" onClick={closeModal}>×</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Prizing;
