import React from 'react'
import pushkart from './images/trolley_image.png'
import './Stylesheets/Whyus.css'

const whyus = () => {
  return (
    <div>
        <section id="whyus">
        <div className="section1" id="services">
        <div className="push-kart">
          <img src={pushkart} alt="Trolley" className="trolley1" />
        </div>
        <div>
          <h2 className="kart-heading">CHOOSING CargoS</h2>
          <p className="kart-headingpara">
            This is a space to share more about the business. Take advantage of this long text to tell people who's behind it,
            what it does, how it began, and other details.
          </p>
        </div>
      </div>
      </section>
    </div>
  )
}

export default whyus