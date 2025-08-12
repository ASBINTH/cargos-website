import React from 'react';
import './App.css';
import Home from './Home';
import Whyus from './Whyus'
import Video from './Videosection'
import Services from './Services';
import Prizing from './Prizing';
import FaqSection from './FaqSection';
import Contact from './Contact';
import Footer from './Footer';
import Navbar from './Navbar';
// import AnimatedCursor from 'react-animated-cursor';



function App() {
  return (
    <>
    <Navbar/>
    <Home/>
    <Whyus/>
    <Video/>
    <Services/>
    <Prizing/>
    <FaqSection/>
    <Contact/>
    <Footer/>

     
     {/* <AnimatedCursor
        innerSize={8}
        outerSize={35}
        color="220, 90, 90"
        outerAlpha={0.4}
        innerScale={0.7}
        outerScale={1.5}
      /> */}
    </>
  );
}

export default App;
