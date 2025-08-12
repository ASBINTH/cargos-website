import React from 'react'
import faq from './images/FAQ-image.png';
import './Stylesheets/FaqSection.css'

const FaqSection = () => {
  return (
    <div>
      <section id="faq">
        <div className="faq-placeholder-section">
        <div className="faq-card">
          <img src={faq} alt="FAQ Placeholder" className="faq-icon" />
          <h3 className="faq-title">You don't have any FAQs yet</h3>
          <p className="faq-subtext">Open the app settings to add the first question & answer to your site.</p>
        </div>
      </div>
      </section>
    </div>
  )
}

export default FaqSection