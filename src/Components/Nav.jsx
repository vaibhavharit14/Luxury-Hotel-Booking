import React, { useRef } from "react";
import "./Nav.css";
import logo from "../assets/icon.png";

function Nav() {
  const menu = useRef();
  const navbar = useRef();

  const menuHandler = () => {
    menu.current.classList.toggle("showNav");
  };
  window.addEventListener('scroll',function(){
    if(this.window.scroll > 100){
      navbar.current.classList.add(navCSS.navbarScroll);
    }
    else{
      navbar.current.classList.remove(navCSS.navbarScroll);
    }
  })

  return (
    <div className="nav-wrapper" ref={navbar}>
      <div className="logo">
        <a href="/"><img src={logo} alt="Logo" /></a>
      </div>

      <ul ref={menu} className="nav-menu">
        <li><a href="#">Home</a></li>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Category</a></li>
        <li><a href="#">Rooms</a></li>
        <li><a href="#">Testimonials</a></li>
        <li><a href="#">Blogs</a></li>
      </ul>

      <div className="nav-btns">
        <button className="btn">Book Now</button>
        <i className="ri-menu-3-line" id="bars" onClick={menuHandler}></i>
      </div>
    </div>
  );
}

export default Nav;