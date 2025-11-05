import React from "react";
import './Footer.css'
import logo from './../../assets/icon.png'
function Footer(){
    return(
        <footer className="footer-wrapper section"> 
      <div className="footer-link">
        <div className="logo">
           <a href="/"><img src={logo} alt="" /></a> 
         </div>
      </div>
      <div className="footer-link">
        <h3>Quick Links</h3>
        <p>About</p>
        <p>Contact Us</p>
        <p>Rooms</p>
        <p>GYM</p>
        <p>Restaurnt</p>
      </div>
      <div className="footer-link">
        <h3>City Branches</h3>
        <p>India</p>
        <p>Maxico</p>
        <p>Russia</p>
        <p>Austrilia</p>
        <p>California</p>
      </div>
      <div className="footer-link">
        <h3>Contact</h3>
        <p>Address : <span>10 street-udaipur ,India</span></p>
        <p>Email : v.harit1@gmail.com</p>
        <p>Phone : 7894561230</p>
      </div>
        </footer>
    )
}
export default Footer