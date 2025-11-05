import React from 'react';
import './Header.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination,Parallax } from 'swiper/modules';
import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';

function Header () {
  return (
    <div className="header-wrapper">
      <Swiper
        modules={[Autoplay, Navigation, Pagination, Parallax]}
        autoplay={{ delay: 3000 }}
        // navigation
        // pagination={{ clickable: true }}
        loop={true}
        parallax={true}
        speed={1500}
        className="my-swiper"
      >
        <SwiperSlide>
          <div className="Header_slide slide1">
            <div className="content">
              <small data-swiper-parallax="-200">Luxury Hotel & Restaurant</small>
              <h2 data-swiper-parallax="-300">Enjoy Your <span>Dream</span> Time With <br/> <span>Luxury</span> Experience</h2>
              <p data-swiper-parallax="-400">Call Now <span>9874563210</span></p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="Header_slide slide2">
            <div className="content">
              <small data-swiper-parallax="-200">Luxury Hotel & Restaurant</small>
              <h2 data-swiper-parallax="-300">Enjoy Your <span>Dream</span> Time With <br/> <span>Luxury</span> Experience</h2>
              <p data-swiper-parallax="-400">Call Now <span>9874563210</span></p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="Header_slide slide3">
            <div className="content">
              <small data-swiper-parallax="-200">Luxury Hotel & Restaurant</small>
              <h2 data-swiper-parallax="-300">Enjoy Your <span>Dream</span> Time With <br/> <span>Luxury</span> Experience</h2>
              <p data-swiper-parallax="-400">Call Now <span>9874563210</span></p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default Header;