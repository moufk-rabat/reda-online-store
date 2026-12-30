import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router-dom";

import { Autoplay, Pagination } from "swiper/modules";

function Heroslider() {
  return (
    <div className="hero">
      <div className="container">
        <Swiper
        loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={true}
          modules={[ Autoplay,Pagination]}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="content">
              <h4>Introducing the new</h4>
              <h3>
                Microsoft Xbox <br /> 360 controller
              </h3>
              <p> Windows xp /10/7/8/ ps, Tv Box </p>
              <Link to="/" className="btn">
                {" "}
                shop Now
              </Link>
            </div>
            <img src="/src/img/banner_Hero1.jpg" alt="banner_Hero1" />
          </SwiperSlide>

          <SwiperSlide>
            <div className="content">
              <h4>Introducing the new</h4>
              <h3>
                Microsoft Xbox <br /> 360 controller
              </h3>
              <p> Windows xp /10/7/8/ ps, Tv Box </p>
              <Link to="/" className="btn">
                {" "}
                shop Now
              </Link>
            </div>
            <img src="/src/img/banner_Hero2.jpg" alt="banner_Hero1" />
          </SwiperSlide>

          <SwiperSlide>
            <div className="content">
              <h4>Introducing the new</h4>
              <h3>
                Microsoft Xbox <br /> 360 controller
              </h3>
              <p> Windows xp /10/7/8/ ps, Tv Box </p>
              <Link to="/" className="btn">
                {" "}
                shop Now
              </Link>
            </div>
            <img src="/src/img/banner_Hero3.jpg" alt="banner_Hero1" />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}

export default Heroslider;
