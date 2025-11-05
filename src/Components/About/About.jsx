import React from 'react'
import './About.css'
import aboutImg from '../../assets/about-one.png'

function About() {
  return (
    <div className='about_wrapper section'> 
     <div className="about-img">
        <img src={aboutImg} alt="about-image" />
     </div>
     <div className="about-content">
        <small className="section-Heading">The Royal Hotel</small>
        <h2 className="section-Title">Where Elegance Meets <span>Excellances</span></h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis praesentium eligendi, quae amet quam voluptas ipsam ea hic aliquam aliquid at dolore illo ullam facere voluptatibus ducimus eveniet sit vel!</p>
        <div className="Cards">
             <p>250+ <span>Awards Wins</span></p>
              <p>250k+ <span>Visitors Vists</span></p>
               <p>150k+ <span>Events</span></p>
            
        </div>
     </div>
    </div>
  )
}

export default About
