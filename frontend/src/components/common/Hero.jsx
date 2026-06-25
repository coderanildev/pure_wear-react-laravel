import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import slider1 from "../../assets/images/banner-1.jpg";
import slider2 from "../../assets/images/banner-2.jpg";

const Hero = () => {
  return (
    <>
       <section className="section-1">
       
          <Swiper spaceBetween={0} slidesPerView={1}>
            <SwiperSlide>
              <img
                className="sliderimg"
                src={slider1}
                alt="Banner 1"
              />
            </SwiperSlide>

            <SwiperSlide>
              <img
                className="sliderimg"
                src={slider2}
                alt="Banner 2"
              />
            </SwiperSlide>
          </Swiper>
        </section>
    </>
  )
}

export default Hero
