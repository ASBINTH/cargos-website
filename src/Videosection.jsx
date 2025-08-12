import React from 'react'
import video1 from './images/file.mp4';
import './Stylesheets/Videosection.css'

const Videosection = () => {
  return (
    <div>
        <section id="video">
     
      <video className="video1" autoPlay muted loop playsInline>
        <source src={video1} type="video/mp4" />
      </video>
      </section>
    </div>
  )
}

export default Videosection