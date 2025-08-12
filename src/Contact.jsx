import React, { useState } from 'react'; 
import './Stylesheets/Contact.css';
import formlogo from './images/form-logo.png';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState({});

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setFormErrors({ ...formErrors, [e.target.name]: '' });
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.firstName.trim()) errors.firstName = 'First name is required';
    if (!formData.lastName.trim()) errors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
    } else {
      console.log('Form submitted:', formData);
      alert('Quote request submitted successfully!');
      setFormData({ firstName: '', lastName: '', email: '', message: '' });
    }
  };

  return (
    <>
    
    <section id="contact">
     <div className="contact-top"></div>
    <div className="quote-section">
      <div className="quote-left">
        <h2 className="quote-title">GET A QUOTE FOR YOUR NEXT SHIPMENT</h2>
        <p className="quote-subtitle">We'll get back to you shortly with a tailor-made estimate.</p>
        <form className="quote-form" onSubmit={handleSubmit}>
          <label>First name *</label>
          <input
            type="text"
            name="firstName"
            placeholder="First name"
            value={formData.firstName}
            onChange={handleInputChange}
          />
          {formErrors.firstName && <span className="error">{formErrors.firstName}</span>}

          <label>Last name *</label>
          <input
            type="text"
            name="lastName"
            placeholder="Last name"
            value={formData.lastName}
            onChange={handleInputChange}
          />
          {formErrors.lastName && <span className="error">{formErrors.lastName}</span>}

          <label>Email *</label>
          <input
            type="email"
            name="email"
            placeholder="example@mysite.com"
            value={formData.email}
            onChange={handleInputChange}
          />
          {formErrors.email && <span className="error">{formErrors.email}</span>}

          <label className="message-label">Message</label>
          <textarea
            name="message"
            rows="4"
            placeholder="Your message here..."
            value={formData.message}
            onChange={handleInputChange}
          ></textarea>

          <button type="submit">Submit</button>
        </form>
      </div>

      <div className="quote-right">
        <img src={formlogo} alt="Box Illustration" className="quote-image" />
      </div>
    </div>
    </section>
    </>
  );
};

export default Contact;
