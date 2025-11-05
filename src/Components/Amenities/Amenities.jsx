import React from "react";
import './Amenities.css';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import img1 from './../../assets/pool.jpg';
import img2 from './../../assets/gym.jpg';
import img3 from './../../assets/rest.jpg';

function Amenities() {
  return (
    <div className="amenities-wrapper section">
      <small className="section-Heading">Luxury Amenities</small>
      <h2 className="section-Title">Our Best <span>Amenities</span></h2>

      <Swiper
      slidePrevClass={1}
      spaceBetween={30}
      loop={true}
      autoplay ={{
        delay:1000,
      }}
      modules={[Autoplay]}
      speed={2000}
      className="swiper">
        <SwiperSlide>
          <div className="amenities-item">
            <img src={img1} alt="Swimming Pool" />
            <div className="contente">
              <h2>Swimming Pool</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi delectus repellendus explicabo quaerat enim numquam voluptas reiciendis excepturi iusto dicta, alias aperiam neque.</p>
              <button>Book Now!</button>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="amenities-item">
            <img src={img2} alt="Gym and Sports" />
            <div className="contente">
              <h2>GYM and Sports</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi delectus repellendus explicabo quaerat enim numquam voluptas reiciendis excepturi iusto dicta, alias aperiam neque.</p>
              <button>Book Now!</button>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="amenities-item">
            <img src={img3} alt="Restro and Cafe" />
            <div className="contente">
              <h2>Restro and Cafe</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi delectus repellendus explicabo quaerat enim numquam voluptas reiciendis excepturi iusto dicta, alias aperiam neque.</p>
              <button>Book Now!</button>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default Amenities;