import React, { useState } from 'react';
import './Stylesheets/Services.css';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const Services = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const accordionData = [
    { title: "Express Delivery", content: "Fast and reliable delivery to your destination." },
    { title: "Logistics Management", content: "Efficient end-to-end logistics solutions." },
    { title: "Customs Clearance", content: "Quick clearance through customs without hassle." },
    { title: "Cargo Insurance", content: "Comprehensive coverage for your goods." },
    { title: "Superior Support", content: "24/7 customer support to assist your needs." }
  ];

  return (
    <section id="services1">

    <div className="accordion-wrapper">
      <h2 className="accordion-heading">COMPREHENSIVE SERVICES</h2>
      <div className="accordion">
        {accordionData.map((item, index) => (
          <div key={index} className="accordion-item">
            <div
              className="accordion-title"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <span>{item.title}</span>
              {openIndex === index ? <FiChevronUp size={28} /> : <FiChevronDown size={28} />}
            </div>
            {openIndex === index && (
              <div className="accordion-content">{item.content}</div>
            )}
          </div>
        ))}
      </div>
    </div>
    </section>
  );
};

export default Services;
