import React from "react";
import './Testimonial.css'

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import img1 from './../../assets/testi-03.jpg';
import img2 from './../../assets/testi-02.jpg';
import img3 from './../../assets/testi-04.jpg';

function Testimonials() { 
    return(
      <div className="testimonial-wrapper section">
       <small className="section-Heading">Testimonials</small>
            <h2 className="section-Title">What Our Clients <span>Says</span></h2>
      
            <Swiper
            slidePrevClass={1}
            spaceBetween={30}
            loop={true}
            autoplay ={{
              delay:1000,
            }}
            breakpoints={{
                0:{
                    slidesPerView:1
                },
                1200:{
                    slidesPerView:2
                }
            }}
            modules={[Autoplay]}
            speed={1500}
            className="swiper">
             <SwiperSlide>
                <div className="testimonials">
                    <img src={img1} alt="" />
                    <div className="contente">
                        <h3>John Doe <span>manager</span></h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias, vitae pariatur error autem officiis omnis ratione ut totam facilis voluptates fugiat, odit praesentium cum quas. Necessitatibus mollitia dolorum corporis cum.</p>
                    </div>
                </div>
             </SwiperSlide>
             <SwiperSlide>
                <div className="testimonials">
                    <img src={img2} alt="" />
                    <div className="contente">
                        <h3>Samantha <span>Sales manager</span></h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias, vitae pariatur error autem officiis omnis ratione ut totam facilis voluptates fugiat, odit praesentium cum quas. Necessitatibus mollitia dolorum corporis cum.</p>
                    </div>
                </div>
             </SwiperSlide>
             <SwiperSlide>
                <div className="testimonials">
                    <img src={img3} alt="" />
                    <div className="contente">
                        <h3>Amrita Doe <span>Excutive manager</span></h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias, vitae pariatur error autem officiis omnis ratione ut totam facilis voluptates fugiat, odit praesentium cum quas. Necessitatibus mollitia dolorum corporis cum.</p>
                    </div>
                </div>
             </SwiperSlide>
               <SwiperSlide>
                <div className="testimonials">
                    <img src={img2} alt="" />
                    <div className="contente">
                        <h3>Samantha <span>Sales manager</span></h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias, vitae pariatur error autem officiis omnis ratione ut totam facilis voluptates fugiat, odit praesentium cum quas. Necessitatibus mollitia dolorum corporis cum.</p>
                    </div>
                </div>
             </SwiperSlide>
            </Swiper>
      </div>
    )
}
export default Testimonials