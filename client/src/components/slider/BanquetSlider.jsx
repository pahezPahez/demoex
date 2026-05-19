import React from 'react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import slides from './slides.js';

export default function BanquetSlider() {
  return (
    <section className="slider-box">
      <Swiper modules={[Autoplay, Pagination]} loop pagination autoplay={{ delay: 3000 }}>
        {slides.map((slide) => (
          <SwiperSlide key={slide.src}>
            <img src={slide.src} alt={slide.title} />
            <b>{slide.title}</b>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
